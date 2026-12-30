const http = require('http');

const PORT = process.env.PORT || 4173;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>my-app · 已跑起来</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background: #f6f8fa; color: #1f2328; }
    main { max-width: 820px; margin: 56px auto; padding: 0 24px; }
    .badge { display: inline-flex; align-items: center; gap: 8px; background: #dafbe1; color: #1a7f37; border: 1px solid #4ac26b; border-radius: 999px; padding: 4px 14px; font-size: 13px; font-weight: 600; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: #2da44e; }
    h1 { font-size: 32px; margin: 20px 0 8px; letter-spacing: -0.02em; }
    p.sub { color: #57606a; margin: 0 0 32px; line-height: 1.6; }
    .card { background: #fff; border: 1px solid #d0d7de; border-radius: 12px; padding: 24px; margin-bottom: 20px; box-shadow: 0 1px 2px rgba(31,35,40,.04); }
    h2 { font-size: 16px; margin: 0 0 16px; color: #1f2328; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #eaeef2; }
    th { color: #57606a; font-weight: 600; width: 140px; }
    tr:last-child th, tr:last-child td { border-bottom: none; }
    code { background: #eff1f3; border-radius: 6px; padding: 2px 6px; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 13px; }
    .ok { color: #1a7f37; font-weight: 600; }
    .muted { color: #8c959f; }
    footer { color: #8c959f; font-size: 13px; margin-top: 28px; text-align: center; }
  </style>
</head>
<body>
  <main>
    <span class="badge"><span class="dot"></span> 运行中 · Node.js</span>
    <h1>my-app 已跑起来</h1>
    <p class="sub">通过 SSH 从 GitHub 克隆到本地并启动的验证服务。当前仓库原本只有 README，因此这里放入了一个零依赖的最小 Node 服务用于验证整条链路。</p>

    <div class="card">
      <h2>前后工作内容对照</h2>
      <table>
        <tr><th>此前</th><td>工作区为空；GitHub 环境未配置；无仓库代码</td></tr>
        <tr><th>环境配置</th><td>gh CLI v2.108.0、ed25519 SSH 密钥、Git 身份 <code>jiayu / 184481434@qq.com</code></td></tr>
        <tr><th>SSH 验证</th><td class="ok">Hi jy800000! You've successfully authenticated ✓</td></tr>
        <tr><th>仓库克隆</th><td><code>git@github.com:jy800000/my-app.git</code> → <code>my-app/</code>（分支 <code>main</code>）</td></tr>
        <tr><th>本次运行</th><td class="ok">本地服务已启动：<code>http://127.0.0.1:4173</code></td></tr>
      </table>
    </div>

    <div class="card">
      <h2>启动方式</h2>
      <table>
        <tr><th>依赖</th><td>零外部依赖，仅使用 Node.js 内置模块</td></tr>
        <tr><th>命令</th><td><code>npm start</code>（或 <code>node server.js</code>）</td></tr>
        <tr><th>运行状态</th><td class="ok">HTTP 200 ✓</td></tr>
      </table>
    </div>

    <footer>my-app · GitHub SSH 克隆与本地运行验证</footer>
  </main>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(html);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`my-app running at http://127.0.0.1:${PORT}`);
});
