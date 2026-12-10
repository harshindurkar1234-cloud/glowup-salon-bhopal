import { copyFile, mkdir, writeFile } from "node:fs/promises";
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

await mkdir(staticDir, { recursive: true });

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

await writeFile(output + "/config.json", JSON.stringify({
  version: 3,
  routes: [
    {
      src: "/(.*)",
      headers: { "Referrer-Policy": "strict-origin-when-cross-origin" },
      continue: true,
    },
  ],
}, null, 2));
