const http = require("http");
const os = require("os");

const port = process.env.PORT || 3000;
const host = process.env.HOST || "0.0.0.0";

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<h1>Bonjour depuis Node.js !</h1><p>Servi par ${os.hostname()}</p>`);
  })
  .listen(port, host, () => console.log(`Écoute sur ${host}:${port}`));
