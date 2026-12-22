---
title: How to write a post
date: 2026-12-21
description: Photos, galleries, code and formatting, with examples to copy.
tags: [guide]
cover: /images/sample/lake.jpg
coverAlt: A drawing of hills beside a lake
draft: true
---

This guide is a draft, so it only shows in your preview. The pictures are samples.

Every post is a text file in `content/posts`. The lines at the top, between the dashes, set the title, date, summary, topics and cover. Everything below them is the post.

Use `tags: [tech]` or `tags: [personal]` to put a post on the matching page in the menu.

## Adding photos

Bring photos in with this command. It makes smaller copies and removes hidden data such as the GPS location. Your originals aren't changed.

```powershell
npm run photos my-trip "C:\path\to\photos"
```

It prints a line for each photo. Paste a line on its own for a single photo, and describe the picture in the square brackets:

```
![Sunrise over the hills](/images/my-trip/sunrise.jpg)
```

## Making a gallery

Put two or more photos on lines next to each other, with no blank line between them:

```
![Sunrise over the hills](/images/my-trip/sunrise.jpg)
![The road through the forest](/images/my-trip/road.jpg)
![Riding home at night](/images/my-trip/night.jpg)
```

![A drawing of hills at sunrise](/images/sample/dawn-hills.jpg)
![A drawing of green forest hills](/images/sample/forest-road.jpg)
![A drawing of hills at night](/images/sample/night-ride.jpg)

## Adding a cover photo

Fill in `cover` and `coverAlt` at the top of the post. The cover shows on the post, the home page and the Photos page, and when someone shares the link.

```yaml
cover: /images/my-trip/sunrise.jpg
coverAlt: Sunrise over the hills
```

## Showing code

Put three backticks and the language name on the line before, and three backticks on the line after:

```js
// Say hello to each friend
const friends = ["Asha", "Ravi"];

function greet(name) {
  return `Hello, ${name}`;
}

friends.forEach((friend) => console.log(greet(friend), 42));
```

## Formatting text

Put a blank line between paragraphs. Use `**bold**` for **bold**, `*italics*` for *italics*, and `[words](https://www.wikipedia.org)` for [a link](https://www.wikipedia.org).

- Start a line with a dash for a list
- Add as many as you need

> Start a line with `>` to quote someone.

## Publishing

Remove `draft: true` from the top when a post is ready. If your GitHub repository is public, draft files can still be read there.
