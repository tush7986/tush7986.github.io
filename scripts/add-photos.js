// Copies photos into the blog, resized and without hidden data such as GPS location.
// Usage: npm run photos my-trip "C:\path\to\photo-or-folder"
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { extname, join, parse } from "node:path";
import sharp from "sharp";

const slugify = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
const [name = "", ...sources] = process.argv.slice(2);
const folder = slugify(name);
if (!folder || !sources.length) {
  console.error('Usage: npm run photos my-trip "C:\\path\\to\\photo-or-folder"');
  process.exit(1);
}
const types = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"];
const files = sources.flatMap((source) => {
  if (!existsSync(source)) {
    console.error(`Not found: ${source}`);
    process.exitCode = 1;
    return [];
  }
  return statSync(source).isDirectory() ? readdirSync(source).sort().map((file) => join(source, file)) : [source];
});
mkdirSync(`content/images/${folder}`, { recursive: true });
const added = [];
for (const file of files) {
  if (statSync(file).isDirectory()) continue;
  if (!types.includes(extname(file).toLowerCase())) {
    console.error(`Skipped ${file}: save it as JPG or PNG first.`);
    continue;
  }
  const path = `/images/${folder}/${slugify(parse(file).name) || "photo"}.jpg`;
  if (existsSync(`content${path}`)) {
    console.error(`Skipped ${file}: content${path} already exists.`);
    continue;
  }
  try {
    await sharp(file).rotate().resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#fff" }).jpeg({ quality: 85 }).toFile(`content${path}`);
    added.push(path);
  } catch (error) {
    console.error(`Could not read ${file}: ${error.message}`);
    process.exitCode = 1;
  }
}
if (added.length) {
  console.log("Added. Paste these lines into your post and describe each photo in the square brackets:\n");
  console.log(added.map((path) => `![](${path})`).join("\n"));
}
