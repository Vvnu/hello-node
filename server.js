const http = require("http");
const fs = require("fs");
const version = require("./version");

// FAIL_MODE (set as a DeployX environment variable) lets you rehearse failures:
//   bad-health -> every request returns 500 (caught by the pre-promotion health check)
//   degrade    -> healthy for 6s, then 500s (caught by the post-promotion watch -> auto-rollback)
function createServer(env = process.env, startedAt = Date.now()) {
  return http.createServer((req, res) => {
    const degraded = env.FAIL_MODE === "degrade" && Date.now() - startedAt > 6000;
    if (env.FAIL_MODE === "bad-health" || degraded) { res.writeHead(500); return res.end("unhealthy"); }
    let build = {};
    try { build = JSON.parse(fs.readFileSync(__dirname + "/dist/build.json", "utf8")); } catch {}
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ app: "hello-node", version, build, path: req.url }));
  });
}
module.exports = { createServer };

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, "0.0.0.0", () => console.log(`hello-node ${version} listening on ${port}`));
}
