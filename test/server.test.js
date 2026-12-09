const test = require("node:test");
const assert = require("node:assert");
const { createServer } = require("../server");

test("serves the version as JSON", async () => {
  const server = createServer({}).listen(0);
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/hello`);
  const body = await res.json();
  server.close();
  assert.strictEqual(res.status, 201);
  assert.strictEqual(body.app, "hello-node");
  assert.strictEqual(body.path, "/hello");
});
