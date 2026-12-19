const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const isCloudflare =
  process.env.CF_PAGES === "1" ||
  process.env.CLOUDFLARE === "1" ||
  process.env.WORKERS_CI === "1";

if (isCloudflare) {
  const rootDir = path.join(__dirname, "..");
  const workerSource = path.join(rootDir, "cloudflare", "vercel-proxy-worker.js");
  const assetsDir = path.join(rootDir, ".open-next", "assets");

  fs.mkdirSync(assetsDir, { recursive: true });
  fs.copyFileSync(workerSource, path.join(assetsDir, "_worker.js"));
  fs.writeFileSync(path.join(assetsDir, ".assetsignore"), "_worker.js\n", "utf8");

  console.log(
    "Cloudflare CI detected: prepared minimal Vercel proxy in .open-next/assets/_worker.js"
  );
} else {
  console.log("Standard Next.js build (Vercel / local)...");
  execSync("npx next build", { stdio: "inherit" });
}
