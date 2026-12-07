import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { build } from "esbuild";

const output = ".vercel/output";
const staticDir = output + "/static";
const source = [
  "index.html",
  "styles.css",
  "glowup-portrait.jpg",
  "glowup-haircut.jpg",
  "glowup-styling.jpg",
  "glowup-facial.jpg",
  "glowup-nails.jpg",
  "glowup-icon.png",
];
const deploymentHost = process.env.VERCEL_URL;
const onVercel = process.argv.includes("--hosted");
const protectionVerified = process.env.GLOWUP_PROTECTED_DEPLOYMENT === "1";

await mkdir(staticDir, { recursive: true });

if (onVercel && !protectionVerified) {
  await Promise.all([...source.filter((path) => path !== "index.html"), "glowup.js"].map((path) =>
    rm(staticDir + "/" + path, { force: true })));
  await writeFile(staticDir + "/index.html",
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Private deployment</title><p>This deployment is private.</p></html>');
  await writeFile(output + "/config.json", JSON.stringify({ version: 3 }));
} else {
  if (onVercel && !/^[a-z0-9-]+\.vercel\.app$/.test(deploymentHost ?? "")) {
    throw new Error("A generated Vercel deployment URL is required.");
  }

  await build({
    entryPoints: ["main.tsx"],
    outfile: staticDir + "/glowup.js",
    bundle: true,
    format: "esm",
    jsx: "automatic",
    minify: true,
    target: "es2022",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  await Promise.all(source.map((path) => copyFile(path, staticDir + "/" + path)));

  const routes = [];
  if (onVercel) {
    // Hobby protects generated deployment URLs. Only serve the app on that URL.
    const hostPattern = "^" + deploymentHost.replaceAll(".", "\\.") + "$";
    routes.push({
      src: "/(.*)",
      missing: [{ type: "host", value: hostPattern }],
      status: 302,
      headers: { Location: "https://" + deploymentHost + "/$1", "Cache-Control": "no-store" },
    });
  }
  routes.push({
    src: "/(.*)",
    headers: { "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" },
    continue: true,
  });
  await writeFile(output + "/config.json", JSON.stringify({ version: 3, routes }, null, 2));
}
