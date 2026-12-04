import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const excludedAssets = [
  "icons.svg",
  "images/hero.png",
  "images/about.png",
  "images/(about.png).png",
  "images/resume.pdf",
];

await Promise.all(
  excludedAssets.map((asset) =>
    rm(resolve("dist", asset), { force: true }),
  ),
);
