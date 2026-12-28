using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System.Diagnostics;

namespace NhomNhanSu;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm());
    }
}

internal sealed class MainForm : Form
{
    private const string AppName = "Nhóm Nhân Sự";
    private static readonly Color BarBg = Color.FromArgb(0x18, 0x18, 0x18);
    private static readonly Color BarHover = Color.FromArgb(0x2b, 0x2b, 0x30);
    private static readonly Color BarPress = Color.FromArgb(0x3a, 0x3a, 0x40);
    private static readonly Color BarFg = Color.FromArgb(0xff, 0xff, 0xff);
    private static readonly Color BarError = Color.FromArgb(0xff, 0x9e, 0x9e);
    private static readonly Color PageBg = Color.FromArgb(0xf4, 0xf4, 0xf6);

    private readonly WebView2 _web = new();
    private readonly Label _status = new();
    private string _appUrl = "";
    private bool _ready;

    private static string LocalRoot => Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "NhomNhanSu");
    private static string UrlFile => Path.Combine(LocalRoot, "url.txt");
    private static string WinFile => Path.Combine(LocalRoot, "window.txt");

    public MainForm()
    {
        Text = AppName;
        Width = 1320;
        Height = 840;
        MinimumSize = new Size(900, 600);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = PageBg;
        LoadWindow();
        try
        {
            var progIcon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            if (progIcon != null) Icon = progIcon;
        }
        catch { /* giữ icon mặc định nếu không đọc được */ }

        var bar = new TableLayoutPanel
        {
            Dock = DockStyle.Top,
            Height = 36,
            BackColor = BarBg,
            ColumnCount = 3,
            RowCount = 1,
            Margin = new Padding(0),
            Padding = new Padding(12, 0, 8, 0)
        };
        bar.ColumnStyles.Add(new ColumnStyle(SizeType.AutoSize));
        bar.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100));
        bar.ColumnStyles.Add(new ColumnStyle(SizeType.AutoSize));
        bar.RowStyles.Add(new RowStyle(SizeType.Percent, 100));

        var brand = new FlowLayoutPanel
        {
            AutoSize = true,
            FlowDirection = FlowDirection.LeftToRight,
            WrapContents = false,
            Margin = new Padding(0),
            Anchor = AnchorStyles.Left
        };
        var logo = new PictureBox
        {
            Size = new Size(18, 18),
            SizeMode = PictureBoxSizeMode.Zoom,
            Margin = new Padding(0, 0, 8, 0)
        };
        try { if (Icon != null) logo.Image = Icon.ToBitmap(); } catch { /* bỏ qua */ }
        var title = new Label
        {
            Text = AppName,
            AutoSize = true,
            ForeColor = BarFg,
            Font = new Font("Segoe UI", 9.5F, FontStyle.Bold),
            Margin = new Padding(0, 2, 0, 0)
        };
        brand.Controls.Add(logo);
        brand.Controls.Add(title);
        bar.Controls.Add(brand, 0, 0);
        bar.Controls.Add(new Control(), 1, 0);

        _status.ForeColor = BarError;
        _status.AutoSize = true;
        _status.Font = new Font("Segoe UI", 9F);
        _status.Margin = new Padding(8, 3, 0, 0);

        var right = new FlowLayoutPanel
        {
            AutoSize = true,
            FlowDirection = FlowDirection.RightToLeft,
            WrapContents = false,
            Margin = new Padding(0),
            Anchor = AnchorStyles.Right
        };
        var reload = BarButton("Tải lại");
        reload.Click += (_, _) => { if (_ready) _web.CoreWebView2.Reload(); };
        var change = BarButton("Đổi link");
        change.Click += (_, _) => PromptUrl(true);
        right.Controls.Add(reload);
        right.Controls.Add(change);
        right.Controls.Add(_status);
        bar.Controls.Add(right, 2, 0);
        Controls.Add(bar);

        _web.Dock = DockStyle.Fill;
        Controls.Add(_web);
        Controls.SetChildIndex(_web, 0);
        FormClosing += (_, _) => SaveWindow();
        Shown += async (_, _) => await InitAsync();
    }

    private void LoadWindow()
    {
        try
        {
            var p = (File.Exists(WinFile) ? File.ReadAllText(WinFile).Trim() : "").Split(',');
            if (p.Length < 2 || !int.TryParse(p[0], out var w) || !int.TryParse(p[1], out var h) || w < 900 || h < 600) return;
            var area = Screen.PrimaryScreen.WorkingArea;
            StartPosition = FormStartPosition.Manual;
            Width = Math.Min(w, area.Width);
            Height = Math.Min(h, area.Height);
            Left = area.Left + Math.Max(0, (area.Width - Width) / 2);
            Top = area.Top + Math.Max(0, (area.Height - Height) / 2);
            if (p.Length >= 3 && p[2] == "1") WindowState = FormWindowState.Maximized;
        }
        catch { /* bỏ qua kích thước cũ hỏng */ }
    }

    private void SaveWindow()
    {
        try
        {
            var b = WindowState == FormWindowState.Maximized ? RestoreBounds : Bounds;
            File.WriteAllText(WinFile, b.Width + "," + b.Height + "," +
                (WindowState == FormWindowState.Maximized ? "1" : "0"));
        }
        catch { /* không ghi được thì dùng kích thước mặc định lần sau */ }
    }

    private static Button BarButton(string text)
    {
        return new Button
        {
            Text = text,
            AutoSize = true,
            FlatStyle = FlatStyle.Flat,
            BackColor = BarBg,
            ForeColor = BarFg,
            Font = new Font("Segoe UI", 9F),
            Margin = new Padding(4, 0, 0, 0),
            Padding = new Padding(10, 5, 10, 5),
            FlatAppearance = { BorderSize = 0, MouseOverBackColor = BarHover, MouseDownBackColor = BarPress },
            Cursor = Cursors.Hand
        };
    }

    private static Button DialogButton(string text)
    {
        return new Button
        {
            Text = text,
            AutoSize = true,
            FlatStyle = FlatStyle.Flat,
            BackColor = Color.FromArgb(0xf4, 0xf4, 0xf6),
            ForeColor = Color.FromArgb(0x27, 0x27, 0x2b),
            Font = new Font("Segoe UI", 9F),
            Margin = new Padding(4, 0, 0, 0),
            Padding = new Padding(8, 2, 8, 2),
            Cursor = Cursors.Hand
        };
    }

    private static string ReadSavedUrl()
    {
        try
        {
            var s = File.Exists(UrlFile) ? File.ReadAllText(UrlFile).Trim() : "";
            return NormalizeUrl(s);
        }
        catch { return null; }
    }

    private static string NormalizeUrl(string s)
    {
        s = (s ?? "").Trim().TrimEnd('/');
        if (!Uri.TryCreate(s, UriKind.Absolute, out var u)) return null;
        if (u.Scheme != Uri.UriSchemeHttps && !(u.Scheme == Uri.UriSchemeHttp &&
            (u.Host == "localhost" || u.Host == "127.0.0.1" ||
             u.HostNameType == UriHostNameType.IPv4 || u.HostNameType == UriHostNameType.IPv6))) return null;
        return u.GetLeftPart(UriPartial.Path);
    }

    private void PromptUrl(bool canCancel)
    {
        using var form = new Form
        {
            Text = "Địa chỉ app " + AppName,
            Width = 460,
            Height = 190,
            FormBorderStyle = FormBorderStyle.FixedDialog,
            StartPosition = FormStartPosition.CenterParent,
            MinimizeBox = false,
            MaximizeBox = false,
            BackColor = Color.White
        };
        var label = new Label
        {
            Text = "Nhập địa chỉ app đã triển khai trên máy chủ của bạn:",
            AutoSize = true,
            Location = new Point(18, 20),
            ForeColor = Color.FromArgb(0x27, 0x27, 0x2b),
            Font = new Font("Segoe UI", 10F)
        };
        var input = new TextBox
        {
            Text = _appUrl,
            Location = new Point(18, 52),
            Width = 406,
            Font = new Font("Segoe UI", 10F)
        };
        var hint = new Label
        {
            Text = "Ví dụ: https://app.tenban.vn hoặc http://103.195.238.40",
            AutoSize = true,
            Location = new Point(18, 82),
            ForeColor = Color.FromArgb(0x6b, 0x6b, 0x76),
            Font = new Font("Segoe UI", 9F)
        };
        var err = new Label
        {
            ForeColor = Color.FromArgb(0xc0, 0x39, 0x2b),
            AutoSize = true,
            Location = new Point(18, 108),
            Font = new Font("Segoe UI", 9F)
        };
        var ok = DialogButton("Lưu & mở");
        ok.Location = new Point(238, 126);
        ok.DialogResult = DialogResult.OK;
        var cancel = DialogButton("Huỷ");
        cancel.Location = new Point(330, 126);
        cancel.DialogResult = DialogResult.Cancel;
        form.AcceptButton = ok;
        form.CancelButton = cancel;
        form.Controls.AddRange(new Control[] { label, input, hint, err, ok, cancel });
        if (form.ShowDialog(this) != DialogResult.OK)
        {
            if (!canCancel) Close();
            return;
        }
        var url = NormalizeUrl(input.Text);
        if (url == null)
        {
            err.Text = "Cần địa chỉ https:// hợp lệ, hoặc http:// với localhost / địa chỉ IP.";
            PromptUrl(canCancel);
            return;
        }
        try
        {
            Directory.CreateDirectory(LocalRoot);
            File.WriteAllText(UrlFile, url);
        }
        catch { /* vẫn dùng trong phiên này nếu không ghi được */ }
        _appUrl = url;
        _status.Text = "";
        if (_ready) _web.CoreWebView2.Navigate(url);
    }

    private async Task InitAsync()
    {
        try
        {
            var url = ReadSavedUrl();
            if (url == null)
            {
                PromptUrl(false);
                if (IsDisposed || !_ready && string.IsNullOrEmpty(_appUrl)) return;
            }
            else _appUrl = url;

            Directory.CreateDirectory(LocalRoot);
            var profileDir = Path.Combine(LocalRoot, "profile");

            var env = await CoreWebView2Environment.CreateAsync(null, profileDir,
                new CoreWebView2EnvironmentOptions { Language = "vi-VN" });
            await _web.EnsureCoreWebView2Async(env);
            _ready = true;

            var core = _web.CoreWebView2;
            core.WebMessageReceived += (_, e) =>
            {
                try
                {
                    using var doc = System.Text.Json.JsonDocument.Parse(e.WebMessageAsJson);
                    var msg = doc.RootElement;
                    if (msg.GetProperty("type").GetString() != "download") return;
                    var name = Path.GetFileName(msg.GetProperty("filename").GetString());
                    if (string.IsNullOrWhiteSpace(name)) name = "xuat.csv";
                    var folder = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
                    var downloads = Path.Combine(folder, "Downloads");
                    Directory.CreateDirectory(downloads);
                    var path = Path.Combine(downloads, name);
                    if (File.Exists(path))
                        path = Path.Combine(downloads,
                            Path.GetFileNameWithoutExtension(name) + "-" + DateTime.Now.ToString("HHmmss") + Path.GetExtension(name));
                    File.WriteAllText(path, msg.GetProperty("content").GetString() ?? "", new System.Text.UTF8Encoding(false));
                }
                catch (Exception ex)
                {
                    MessageBox.Show("Không lưu được tệp xuất: " + ex.Message,
                        AppName, MessageBoxButtons.OK, MessageBoxIcon.Warning);
                }
            };
            core.DownloadStarting += (_, e) =>
            {
                var folder = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
                var downloads = Path.Combine(folder, "Downloads");
                Directory.CreateDirectory(downloads);
                var name = Path.GetFileName(e.ResultFilePath);
                if (string.IsNullOrWhiteSpace(name)) name = "xuat.csv";
                e.ResultFilePath = Path.Combine(downloads, name);
                e.Handled = true;
            };
            core.NewWindowRequested += (_, e) =>
            {
                e.Handled = true;
                if (!string.IsNullOrWhiteSpace(e.Uri))
                {
                    try { Process.Start(new ProcessStartInfo(e.Uri) { UseShellExecute = true }); }
                    catch { }
                }
            };
            core.ContextMenuRequested += (_, e) => e.Handled = true;
            core.NavigationCompleted += (_, e) =>
            {
                _status.Text = e.IsSuccess ? "" : "Không tải được · kiểm tra mạng hoặc đổi link";
            };
            _web.NavigationStarting += (_, e) =>
            {
                if (!e.Uri.StartsWith(_appUrl, StringComparison.OrdinalIgnoreCase) &&
                    !e.Uri.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
                {
                    e.Cancel = true;
                }
            };
            core.Navigate(_appUrl);
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                "Không khởi động được trình duyệt nhúng WebView2.\n\n" +
                "Hãy cài đặt Microsoft Edge WebView2 Runtime (bản Evergreen) rồi mở lại ứng dụng.\n\n" +
                "Chi tiết: " + ex.Message,
                AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }
}
