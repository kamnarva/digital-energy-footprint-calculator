const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8"
};

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost:3000");
  const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  const target = path.join(root, file);

  if (!target.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(target, (error, content) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream" });
    res.end(content);
  });
}).listen(3000, "127.0.0.1", () => {
  console.log("Digital Energy Footprint Calculator running at http://localhost:3000");
});
