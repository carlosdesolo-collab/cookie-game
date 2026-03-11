const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000; // Railway sets PORT automatically

const indexPath = path.join(__dirname, "index.html");
const indexHtml = fs.readFileSync(indexPath, "utf-8");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(indexHtml);
});

server.listen(PORT, () => {
  console.log(`Cookie game running on port ${PORT}`);
});
