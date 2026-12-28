// Nhóm Nhân Sự — Supabase Edge Function: gửi thông báo đẩy APNs khi có phiếu/đơn chờ duyệt.
// Triển khai:  supabase functions deploy push-notify
// Bí mật cần đặt:
//   supabase secrets set APNS_KEY_ID=... APNS_TEAM_ID=... APNS_BUNDLE_ID=com.nhomnhansu.app APNS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
// Bật thử nghiệm (gửi tới sandbox APNs):  supabase secrets set APNS_SANDBOX=true
// (Thiếu APNS_SANDBOX → gửi production; app TestFlight/App Store dùng production. Xcode chạy trực tiếp dùng sandbox.)

import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const APNS_HOST = Deno.env.get("APNS_SANDBOX") === "true"
  ? "https://api.sandbox.push.apple.com"
  : "https://api.push.apple.com";

type NotifyBody = { type?: string; id?: string };

type Target = { token: string };

function b64url(data: Uint8Array | string): string {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function apnsJwt(keyId: string, teamId: string, pem: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "ES256", kid: keyId }));
  const claims = b64url(JSON.stringify({ iss: teamId, iat: now }));
  const body = pem.replace(/\\n/g, "\n");
  const der = Uint8Array.from(atob(body.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(header + "." + claims)));
  return header + "." + claims + "." + b64url(sig);
}

async function sendApns(token: string, title: string, body: string, data: Record<string, string>, jwt: string, bundleId: string) {
  const res = await fetch(`${APNS_HOST}/3/device/${token}`, {
    method: "POST",
    headers: {
      "authorization": `bearer ${jwt}`,
      "apns-topic": bundleId,
      "apns-push-type": "alert",
      "apns-priority": "10",
      "apns-expiration": String(Math.floor(Date.now() / 1000) + 3600),
      "content-type": "application/json",
    },
    body: JSON.stringify({
      aps: { alert: { title, body }, sound: "default" },
      ...data,
    }),
  });
  return { ok: res.ok, status: res.status, body: res.ok ? "" : await res.text() };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "")
    || req.headers.get("apikey") || "";
  if (!token) return json({ ok: false, error: "Unauthorized" }, 401);
  const supa = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "");
  const { data: authCheck, error: authErr } = await supaAdmin.auth.getUser(token);
  if (authErr || !authCheck?.user) return json({ ok: false, error: "Unauthorized" }, 401);
  try {
    const keyId = Deno.env.get("APNS_KEY_ID") || "";
    const teamId = Deno.env.get("APNS_TEAM_ID") || "";
    const bundleId = Deno.env.get("APNS_BUNDLE_ID") || "com.nhomnhansu.app";
    const pem = Deno.env.get("APNS_PRIVATE_KEY") || "";
    if (!keyId || !teamId || !pem) {
      return new Response(JSON.stringify({ ok: false, error: "Thiếu bí mật APNs (APNS_KEY_ID / APNS_TEAM_ID / APNS_PRIVATE_KEY)" }), { status: 500, headers: { ...CORS, "content-type": "application/json" } });
    }
    const payload = (await req.json().catch(() => ({}))) as NotifyBody;
    const type = payload.type || "";
    const id = payload.id || "";
    if (!type || !id) return new Response(JSON.stringify({ ok: false, error: "Thiếu type/id" }), { status: 400, headers: { ...CORS, "content-type": "application/json" } });

    const supaAdmin = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");
    const { data: profiles } = await supaAdmin
      .from("profiles")
      .select("auth_id, role, company_ids, department_ids, status, locked")
      .eq("status", "Đang hoạt động");
    const active = (profiles || []).filter((p: any) => p.auth_id && p.role !== "manager" && !p.locked);
    if (!active.length) return json({ ok: true, sent: 0, reason: "no active approvers" });

    let title = "Có mục mới chờ duyệt";
    let body = "Bạn có phiếu/đơn mới cần xem xét.";
    const data: Record<string, string> = { route: "thu-chi", type, id };
    let approvers = active;

    if (type === "voucher") {
      const { data: row } = await supaAdmin.from("vouchers").select("id, company_id, data").eq("id", id).maybeSingle();
      if (!row) return json({ ok: false, error: "Không tìm thấy chứng từ" }, 404);
      const v: any = row.data || {};
      const amount = Number(v.amount || 0);
      const codes = new Set(receivers(active, v, row.company_id));
      approvers = active.filter((p: any) => codes.has(p.auth_id));
      title = v.kind === "Thu" ? "Phiếu thu mới" : "Phiếu chi chờ duyệt";
      body = `${v.code || "Chứng từ"} · ${v.kind || ""} ${new Intl.NumberFormat("vi-VN").format(amount)} đ · ${v.note || v.category || ""}`.trim();
      data.route = "thu-chi";
    } else if (type === "leave") {
      const { data: row } = await supaAdmin.from("leaves").select("id, emp_id, company_id, data").eq("id", id).maybeSingle();
      if (!row) return json({ ok: false, error: "Không tìm thấy đơn nghỉ" }, 404);
      const lv: any = row.data || {};
      const { data: emp } = row.emp_id
        ? await supaAdmin.from("employees").select("dept_id").eq("id", row.emp_id).maybeSingle()
        : { data: null };
      const { data: depts } = await supaAdmin.from("departments").select("id, parent_id").eq("company_id", row.company_id);
      const tree = deptTree(depts || [], emp?.dept_id || null);
      approvers = active.filter((p: any) => {
        if (p.role === "director") return true;
        if (p.role === "hr") return !(p.company_ids || []).length || (p.company_ids || []).includes(row.company_id);
        if (p.role === "manager") return tree.some((d: string) => (p.department_ids || []).includes(d));
        return false;
      });
      const { data: e2 } = row.emp_id ? await supaAdmin.from("employees").select("data").eq("id", row.emp_id).maybeSingle() : { data: null };
      title = "Đơn nghỉ phép chờ duyệt";
      body = `${e2?.data?.name || "Nhân viên"} · ${lv.type || "Nghỉ phép"} ${lv.from || ""}${lv.to && lv.to !== lv.from ? " – " + lv.to : ""}`.trim();
      data.route = "cham-cong";
    } else {
      return json({ ok: false, error: "Loại thông báo không hỗ trợ" }, 400);
    }

    const ids = approvers.map((p: any) => p.auth_id);
    if (!ids.length) return json({ ok: true, sent: 0, reason: "no receivers" });
    const { data: tokens } = await supaAdmin.from("push_tokens").select("token").in("auth_id", ids);
    const targets: Target[] = (tokens || []) as Target[];
    if (!targets.length) return json({ ok: true, sent: 0, reason: "no tokens" });

    const jwt = await apnsJwt(keyId, teamId, pem);
    let sent = 0, removed = 0;
    for (const t of targets) {
      const r = await sendApns(t.token, title, body, data, jwt, bundleId);
      if (r.ok) { sent++; continue; }
      if (r.status === 410 || r.status === 400) {
        await supaAdmin.from("push_tokens").delete().eq("token", t.token);
        removed++;
      }
    }
    return json({ ok: true, targets: targets.length, sent, removed });
  } catch (err) {
    return json({ ok: false, error: String(err?.message || err) }, 500);
  }
});

function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { ...CORS, "content-type": "application/json" } });
}

function receivers(active: any[], v: any, companyId: string): string[] {
  const amount = Number(v.amount || 0);
  const out: string[] = [];
  for (const p of active) {
    if (p.role === "director") out.push(p.auth_id);
    else if (p.role === "hr" && v.status === "Chờ duyệt") {
      if ((v.stage === "HR" || !v.stage) && (!(p.company_ids || []).length || (p.company_ids || []).includes(companyId))) out.push(p.auth_id);
    }
  }
  return out;
}

function deptTree(depts: { id: string; parent_id: string | null }[], start: string | null): string[] {
  const out = new Set<string>();
  if (!start) return [];
  const walk = (id: string | null) => {
    if (!id || out.has(id)) return;
    out.add(id);
    depts.filter((d) => d.parent_id === id).forEach((d) => walk(d.id));
  };
  walk(start);
  return [...out];
}
