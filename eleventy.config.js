import { readFileSync } from "node:fs";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import Image, { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

const site = JSON.parse(readFileSync(new URL("./_data/site.json", import.meta.url), "utf8"));
const base = site.url.replace(/\/+$/, "") + "/";
const fonts = "node_modules/@fontsource-variable";

// Topics in the menu. Their pages exist even before the first post.
const menuTopics = ["tech", "personal"];

// Two or more images in one paragraph become a gallery.
function galleries(md) {
  md.core.ruler.push("galleries", ({ tokens }) => {
    tokens.forEach((token, i) => {
      if (token.type !== "inline" || tokens[i - 1]?.type !== "paragraph_open") return;
      const images = token.children.filter((child) => child.type === "image");
      const onlyImages = token.children.every((child) =>
        ["image", "softbreak", "hardbreak"].includes(child.type) || !child.content.trim());
      if (images.length < 2 || !onlyImages) return;
      token.children = images;
      tokens[i - 1].tag = tokens[i + 1].tag = "div";
      tokens[i - 1].attrJoin("class", "gallery");
    });
  });
}

export default function (config) {
  config.addPassthroughCopy("content/images/favicon.svg");
  config.addPassthroughCopy("content/css");
  config.addPassthroughCopy({
    [`${fonts}/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2`]: "fonts/heading.woff2",
    [`${fonts}/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2`]: "fonts/body.woff2",
    [`${fonts}/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-italic.woff2`]: "fonts/body-italic.woff2",
  });

  config.amendLibrary("md", (md) => md.use(galleries));
  config.addPlugin(syntaxHighlight);

  // Resizes every image for the web and removes hidden data such as GPS location.
  config.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    widths: [480, 960, 1600],
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 64rem) 58rem, 100vw" },
    },
  });

  // Posts with "draft: true" show in the local preview but are never published.
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  config.addFilter("readableDate", (date) =>
    new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date));
  config.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  config.addFilter("topics", (tags = []) => tags.filter((tag) => tag !== "posts"));
  config.addFilter("absolute", (path) => new URL(path, base).href);
  config.addFilter("withCover", (posts = []) => posts.filter((post) => post.data.cover));

  // The picture shown when a post is shared on social media.
  config.addAsyncFilter("shareImage", async (path) => {
    const result = await Image(`content${path}`, {
      widths: [1200], formats: ["jpeg"], outputDir: "_site/img/", urlPath: "/img/",
    });
    return new URL(result.jpeg[0].url, base).href;
  });

  config.addCollection("topicList", (api) => {
    const used = api.getFilteredByTag("posts").flatMap((post) => post.data.tags);
    return [...new Set([...menuTopics, ...used])].filter((tag) => tag !== "posts");
  });

  // Every photo used in a post, newest post first.
  config.addCollection("photos", (api) =>
    [...api.getFilteredByTag("posts")].reverse().flatMap((post) => {
      const text = post.rawInput.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").replace(/`[^`\n]*`/g, "");
      const photos = [...text.matchAll(/!\[([^\]]*)\]\((\/images\/[^)\s]+)/g)].map(([, alt, src]) => ({ alt, src }));
      if (post.data.cover) photos.unshift({ src: post.data.cover, alt: post.data.coverAlt || post.data.title });
      const unique = photos.filter((photo, i) => photos.findIndex(({ src }) => src === photo.src) === i);
      return unique.map((photo) => ({ ...photo, post }));
    }));

  config.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: site.language,
      title: site.name,
      subtitle: site.description,
      base,
      author: { name: site.name },
    },
  });

  return {
    dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
