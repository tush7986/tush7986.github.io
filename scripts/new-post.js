// Usage: npm run new "My post title"
import { existsSync, writeFileSync } from "node:fs";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Give the post a title, for example: npm run new "My first trip"');
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const slug = title.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || date;
const file = `content/posts/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists. Choose a different title.`);
  process.exit(1);
}
writeFileSync(file, `---
title: ${JSON.stringify(title)}
date: ${date}
description: ""
tags: [personal]
cover: ""
coverAlt: ""
draft: true
---

Start writing here.
`);
console.log(`Created ${file}. Remove "draft: true" when it is ready to publish.`);
