/* Nhóm Nhân Sự — dữ liệu mẫu cố định cho bản Demo (chỉ dùng khi bật DEMO trong config.js) */
window.DEMO_DATA = (function () {
  "use strict";

  function pad(n) { return String(n).padStart(2, "0"); }
  function d(offset) {
    var x = new Date(); x.setDate(x.getDate() + (offset || 0));
    return pad(x.getDate()) + "/" + pad(x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function m(offset) {
    var x = new Date(); x.setDate(1); x.setMonth(x.getMonth() + (offset || 0));
    return pad(x.getMonth() + 1) + "/" + x.getFullYear();
  }

  return function build() {
    var MONTH = m(0), PREV = m(-1), PREV2 = m(-2);
    var C1 = "demo-c1", C2 = "demo-c2";
    var companies = [
      { id: C1, name: "Công ty TNHH Minh Anh", short: "Minh Anh", code: "MA", manager: "Trần Minh Anh", status: "Đang hoạt động",
        payDay: "28", leaveDays: 12, workHours: "08:00 – 17:00", contractAlert: "30", alertOverdue: true, exportPayslip: true, reportEmail: "ketoan@minhanh.demo" },
      { id: C2, name: "Công ty CP Sài Gòn Phát Triển", short: "SGPT", code: "SG", manager: "Lê Quốc Bảo", status: "Đang hoạt động",
        payDay: "25", leaveDays: 12, workHours: "08:30 – 17:30", contractAlert: "30", alertOverdue: true, exportPayslip: true, reportEmail: "ketoan@sgpt.demo" }
    ];
    var departments = [
      { id: "demo-d1", companyId: C1, parentId: null, name: "Ban Giám đốc", manager: "Trần Minh Anh" },
      { id: "demo-d2", companyId: C1, parentId: null, name: "Kinh doanh", manager: "Phạm Hải Nam" },
      { id: "demo-d3", companyId: C1, parentId: "demo-d2", name: "Chăm sóc khách hàng", manager: "Nguyễn Thu Thảo" },
      { id: "demo-d4", companyId: C1, parentId: null, name: "Kỹ thuật", manager: "Vũ Đức Long" },
      { id: "demo-d5", companyId: C1, parentId: null, name: "Hành chính – Nhân sự", manager: "Đỗ Thị Lan" },
      { id: "demo-d6", companyId: C2, parentId: null, name: "Ban Giám đốc", manager: "Lê Quốc Bảo" },
      { id: "demo-d7", companyId: C2, parentId: null, name: "Vận hành", manager: "Bùi Văn Hùng" },
      { id: "demo-d8", companyId: C2, parentId: null, name: "Kế toán", manager: "Hoàng Thị Mai" }
    ];
    var empDefs = [
      ["e1", C1, "demo-d1", "Trần Minh Anh", "Giám đốc nhóm", "Đang làm", 45000000, -820, "minhanh@minhanh.demo"],
      ["e2", C1, "demo-d2", "Phạm Hải Nam", "Trưởng phòng Kinh doanh", "Đang làm", 24000000, -640, "nam.pham@minhanh.demo"],
      ["e3", C1, "demo-d3", "Nguyễn Thu Thảo", "Chuyên viên CSKH", "Đang làm", 13500000, -410, "thao.nguyen@minhanh.demo"],
      ["e4", C1, "demo-d4", "Vũ Đức Long", "Kỹ sư phần mềm", "Đang làm", 28000000, -530, "long.vu@minhanh.demo"],
      ["e5", C1, "demo-d4", "Lý Hoàng Yến", "Kỹ sư kiểm thử", "Thử việc", 16000000, -25, "yen.ly@minhanh.demo"],
      ["e6", C1, "demo-d5", "Đỗ Thị Lan", "Chuyên viên Nhân sự", "Đang làm", 17500000, -300, "lan.do@minhanh.demo"],
      ["e7", C2, "demo-d6", "Lê Quốc Bảo", "Giám đốc công ty", "Đang làm", 38000000, -700, "bao.le@sgpt.demo"],
      ["e8", C2, "demo-d7", "Bùi Văn Hùng", "Quản đốc vận hành", "Đang làm", 22000000, -480, "hung.bui@sgpt.demo"],
      ["e9", C2, "demo-d8", "Hoàng Thị Mai", "Kế toán trưởng", "Đang làm", 21000000, -360, "mai.hoang@sgpt.demo"],
      ["e10", C2, "demo-d7", "Ngô Minh Khôi", "Nhân viên vận hành", "Nghỉ thai sản", 12500000, -210, "khoi.ngo@sgpt.demo"]
    ];
    var employees = empDefs.map(function (r, i) {
      var code = (r[1] === C1 ? "MA" : "SG") + "-" + String(1001 + i);
      var contractEnd = d(20 + i * 35);
      return {
        id: "demo-" + r[0], code: code, name: r[3], companyId: r[1], deptId: r[2], position: r[4],
        status: r[5], salary: r[6], dob: "—", start: d(r[7]), email: r[8], phone: "09" + String(12000000 + i * 75311),
        manager: i <= 4 ? "Trần Minh Anh" : "Lê Quốc Bảo", leaveBalance: 12 - (i % 4), avatar: null,
        contracts: [{ id: "demo-hd" + r[0], type: "1 năm", number: "HD-" + code + "-2026", start: d(r[7]), end: contractEnd, status: i === 4 ? "Chờ ký" : "Còn hiệu lực" }],
        docs: i === 0 || i === 5 ? [{ name: "CMND_" + code + ".pdf", date: d(-120), path: "demo/" + code + ".pdf" }] : [],
        history: [{ date: d(-7), text: "Cập nhật thông tin nhân sự" }, { date: d(r[7]), text: "Tạo hồ sơ nhân viên" }]
      };
    });

    var attendance = {};
    [MONTH, PREV, PREV2].forEach(function (mo, mi) {
      employees.forEach(function (e, i) {
        attendance[mo + "|" + e.id] = {
          empId: e.id, companyId: e.companyId, month: mo,
          present: e.status === "Nghỉ thai sản" ? 0 : 20 - (i % 3),
          late: 1 + (i % 2) + mi, absent: i % 4 === 0 ? 1 : 0,
          leave: e.status === "Nghỉ thai sản" ? 20 : (i === 2 ? 2 : 0),
          totalHours: (20 - (i % 3)) * 8 + (i % 3),
          recent: [{ date: d(0), status: i === 2 ? "Nghỉ phép" : "Đi làm" }, { date: d(-1), status: "Đi làm" }]
        };
      });
    });

    var leaves = [
      { id: "demo-l1", empId: "demo-e3", companyId: C1, type: "Nghỉ phép năm", from: d(-1), to: d(1), days: 3, reason: "Việc gia đình", submitted: d(-5), status: "Chờ duyệt" },
      { id: "demo-l2", empId: "demo-e5", companyId: C1, type: "Nghỉ ốm", from: d(2), to: d(3), days: 2, reason: "Khám sức khoẻ", submitted: d(-1), status: "Chờ duyệt" },
      { id: "demo-l3", empId: "demo-e9", companyId: C2, type: "Nghỉ phép năm", from: d(5), to: d(6), days: 2, reason: "Nghỉ cuối tuần kéo dài", submitted: d(-2), status: "Chờ duyệt" },
      { id: "demo-l4", empId: "demo-e4", companyId: C1, type: "Nghỉ phép năm", from: d(-12), to: d(-11), days: 2, reason: "Du lịch", submitted: d(-16), status: "Đã duyệt" }
    ];
    var payroll = employees.map(function (e, i) {
      var base = e.salary, allowance = 1500000 + (i % 3) * 500000, overtime = (i % 4) * 450000, deduction = i % 3 === 0 ? 350000 : 0;
      return { id: "demo-p" + i, empId: e.id, companyId: e.companyId, month: MONTH,
        base: base, allowance: allowance, overtime: overtime, deduction: deduction,
        net: base + allowance + overtime - deduction, status: i < 4 ? "Đã chốt" : "Chờ duyệt" };
    });
    var financeSettings = [
      { companyId: C1, limitManager: 3000000, limitHr: 10000000, closedMonth: "" },
      { companyId: C2, limitManager: 3000000, limitHr: 10000000, closedMonth: "" }
    ];
    var partners = [
      { id: "demo-pa1", companyId: C1, name: "Công ty TNHH Ánh Sáng Việt", type: "Khách hàng", phone: "028 3821 4567", email: "kehoach@anhsang.demo", note: "Hợp đồng bảo trì định kỳ" },
      { id: "demo-pa2", companyId: C1, name: "Công ty CP Văn Phòng Mới", type: "Nhà cung cấp", phone: "028 3890 1122", email: "banhang@vanphongmoi.demo", note: "Vật tư văn phòng" },
      { id: "demo-pa3", companyId: C2, name: "Tập đoàn Đại Dương", type: "Khách hàng", phone: "028 3512 8899", email: "tt@daiduong.demo", note: "Dự án vận hành kho" },
      { id: "demo-pa4", companyId: C2, name: "Công ty TNHH Logistics Sài Gòn", type: "Nhà cung cấp", phone: "028 3777 4455", email: "cs@logistics.demo", note: "Vận chuyển hàng hoá" }
    ];
    var debts = [
      { id: "demo-de1", companyId: C1, partnerId: "demo-pa1", kind: "Phải thu", amount: 45000000, paid: 15000000, dueDate: d(-6), note: "Hợp đồng tháng trước", payments: [{ code: "MA-0002", date: d(-10), amount: 15000000 }] },
      { id: "demo-de2", companyId: C2, partnerId: "demo-pa3", kind: "Phải thu", amount: 78000000, paid: 20000000, dueDate: d(12), note: "Nghiệm thu giai đoạn 1", payments: [{ code: "SG-0001", date: d(-14), amount: 20000000 }] },
      { id: "demo-de3", companyId: C1, partnerId: "demo-pa2", kind: "Phải trả", amount: 18500000, paid: 5000000, dueDate: d(5), note: "Đơn hàng văn phòng phẩm", payments: [{ code: "MA-0005", date: d(-8), amount: 5000000 }] },
      { id: "demo-de4", companyId: C2, partnerId: "demo-pa4", kind: "Phải trả", amount: 32000000, paid: 0, dueDate: d(-2), note: "Cước vận chuyển tháng trước", payments: [] }
    ];
    var vouchers = [
      { id: "demo-v1", companyId: C1, code: "MA-0001", kind: "Thu", amount: 68000000, date: d(-4), month: MONTH, category: "Doanh thu bán hàng", note: "Thanh toán hợp đồng dịch vụ", partnerId: "", createdBy: "Trần Minh Anh", createdAt: d(-4), approvedBy: "Trần Minh Anh", status: "Đã duyệt", stage: "", locked: false },
      { id: "demo-v2", companyId: C1, code: "MA-0002", kind: "Thu", amount: 15000000, date: d(-10), month: PREV, category: "Thu công nợ", note: "Thu nợ Ánh Sáng Việt", partnerId: "demo-pa1", createdBy: "Hoàng Thị Mai", createdAt: d(-10), approvedBy: "Trần Minh Anh", status: "Đã duyệt", stage: "", locked: false },
      { id: "demo-v3", companyId: C1, code: "MA-0003", kind: "Chi", amount: 12500000, date: d(-3), month: MONTH, category: "Tiền lương", note: "Tạm ứng lương nhân viên", partnerId: "", createdBy: "Đỗ Thị Lan", createdAt: d(-3), approvedBy: "Trần Minh Anh", status: "Đã duyệt", stage: "", locked: false },
      { id: "demo-v4", companyId: C1, code: "MA-0004", kind: "Chi", amount: 6500000, date: d(-1), month: MONTH, category: "Mua hàng", note: "Mua thiết bị cho phòng kỹ thuật", partnerId: "", createdBy: "Hoàng Thị Mai", createdAt: d(-1), approvedBy: "", status: "Chờ duyệt", stage: "HR", locked: false },
      { id: "demo-v5", companyId: C1, code: "MA-0005", kind: "Chi", amount: 5000000, date: d(-8), month: PREV, category: "Chi khác", note: "Thanh toán một phần Văn Phòng Mới", partnerId: "demo-pa2", createdBy: "Trần Minh Anh", createdAt: d(-8), approvedBy: "Trần Minh Anh", status: "Đã duyệt", stage: "", locked: false },
      { id: "demo-v6", companyId: C2, code: "SG-0001", kind: "Thu", amount: 20000000, date: d(-14), month: PREV, category: "Thu công nợ", note: "Thu nợ Đại Dương", partnerId: "demo-pa3", createdBy: "Hoàng Thị Mai", createdAt: d(-14), approvedBy: "Lê Quốc Bảo", status: "Đã duyệt", stage: "", locked: false },
      { id: "demo-v7", companyId: C2, code: "SG-0002", kind: "Chi", amount: 14200000, date: d(-2), month: MONTH, category: "Thuê mặt bằng", note: "Tiền thuê kho tháng này", partnerId: "", createdBy: "Hoàng Thị Mai", createdAt: d(-2), approvedBy: "", status: "Chờ duyệt", stage: "Director", locked: false },
      { id: "demo-v8", companyId: C2, code: "SG-0003", kind: "Thu", amount: 34500000, date: d(-20), month: PREV2, category: "Doanh thu bán hàng", note: "Doanh thu vận hành kho", partnerId: "", createdBy: "Lê Quốc Bảo", createdAt: d(-20), approvedBy: "Lê Quốc Bảo", status: "Đã duyệt", stage: "", locked: false }
    ];
    var accounts = [
      { id: "demo-u1", authId: "demo-auth-1", name: "Trần Minh Anh", email: "giamdoc@nhomnhansu.demo", role: "Giám đốc", companyIds: [], departmentIds: [], status: "Đang hoạt động", joined: d(-820), locked: false },
      { id: "demo-u2", authId: null, name: "Đỗ Thị Lan", email: "hr@nhomnhansu.demo", role: "HR", companyIds: [], departmentIds: [], status: "Đang hoạt động", joined: d(-300), locked: false },
      { id: "demo-u3", authId: null, name: "Phạm Hải Nam", email: "truongphong@nhomnhansu.demo", role: "Trưởng phòng", companyIds: [C1], departmentIds: ["demo-d2", "demo-d3"], status: "Đang hoạt động", joined: d(-640), locked: false },
      { id: "demo-u4", authId: null, name: "Hoàng Thị Mai", email: "ketoan@nhomnhansu.demo", role: "Kế toán", companyIds: [], departmentIds: [], status: "Đang hoạt động", joined: d(-360), locked: false }
    ];
    var activity = [
      { id: "demo-a1", actorId: "demo-u4", actorName: "Hoàng Thị Mai", text: "đã lập chứng từ chi", target: "6.500.000 đ", targetId: "demo-v4", companyId: C1, meta: d(-1) + " · " + MONTH },
      { id: "demo-a2", actorId: "demo-u2", actorName: "Đỗ Thị Lan", text: "đã tạo đơn nghỉ phép cho", target: "Lý Hoàng Yến", targetId: "demo-e5", companyId: C1, meta: d(-1) + " · " + MONTH },
      { id: "demo-a3", actorId: "demo-u1", actorName: "Trần Minh Anh", text: "đã duyệt chi", target: "12.500.000 đ", targetId: "demo-v3", companyId: C1, meta: d(-3) + " · " + MONTH },
      { id: "demo-a4", actorId: "demo-u1", actorName: "Trần Minh Anh", text: "đã cập nhật hồ sơ của", target: "Vũ Đức Long", targetId: "demo-e4", companyId: C1, meta: d(-7) + " · " + MONTH }
    ];
    return {
      companies: companies, departments: departments, employees: employees, attendance: attendance,
      leaves: leaves, payroll: payroll, accounts: accounts, activity: activity,
      vouchers: vouchers, financeSettings: financeSettings, partners: partners, debts: debts
    };
  };
})();
