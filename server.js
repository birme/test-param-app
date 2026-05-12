const http = require('http');

const PORT = process.env.PORT || 8080;
const secret = process.env.MY_SECRET || '(not set)';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<!DOCTYPE html>
<html>
<head><title>Param Store Test</title>
<style>body{font-family:sans-serif;max-width:600px;margin:80px auto;padding:0 20px;}
.secret{background:#f0f4ff;border:1px solid #c0c8e0;border-radius:6px;padding:16px 20px;font-family:monospace;font-size:1.1em;word-break:break-all;}
</style></head>
<body>
<h1>Parameter Store Test</h1>
<p>Value of <code>MY_SECRET</code> read from the parameter store:</p>
<div class="secret">${secret}</div>
</body>
</html>`);
});

server.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
