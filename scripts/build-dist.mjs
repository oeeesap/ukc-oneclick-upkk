// Build for Prisma Compute: assemble the runtime tree in dist/.
// dist/front.js is the entry (front proxy); it reads dist/index.html and
// spawns dist/index.js (the Uptime Kuma launcher) on PORT+10, so all three
// files must sit together in the build output.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

cpSync(path.join(root, "scripts", "front-proxy.js"), path.join(dist, "front.js"));
cpSync(path.join(root, "app", "index.js"), path.join(dist, "index.js"));
cpSync(path.join(root, "index.html"), path.join(dist, "index.html"));

console.log("dist/ ready: front.js, index.js, index.html");
