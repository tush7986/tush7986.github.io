// Settings shared by every post in this folder.
export default {
  layout: "post.njk",
  tags: ["posts"],
  isPost: true,
  eleventyComputed: {
    permalink: (data) => `/posts/${data.page.fileSlug}/`,
  },
};
