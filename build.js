// "Build" step: stamps build metadata the server serves. Also shows secret redaction in DeployX logs:
// build-time env vars are visible here, but DeployX masks their values in stored/streamed logs.
const fs = require("fs");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/build.json", JSON.stringify({ builtAt: new Date().toISOString(), node: process.version }));
console.log("build ok; API_TOKEN =", process.env.API_TOKEN ?? "(unset)");
