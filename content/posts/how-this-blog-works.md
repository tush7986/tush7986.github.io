---
title: How this blog works
date: 2026-12-23
description: No server and no database. Two diagrams show how a text file on my laptop becomes a page on tzmh.in.
tags: [tech]
draft: true
---

I built this blog with help from Claude, and one of my first questions was: do I need a server for this? The answer was no, and these two diagrams show why.

## From my laptop to the web

<figure class="diagram">
<svg viewBox="0 0 400 452" role="img" aria-labelledby="publish-title" font-family="Body, system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text, #1b2a3a)">
<title id="publish-title">On my laptop, I write posts in Markdown and shrink photos. A git push sends them to GitHub Actions, where Eleventy combines them with Nunjucks layouts and CSS into finished pages. Those are deployed to GitHub Pages at tzmh.in.</title>
<defs><marker id="publish-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--link, #1a5c9c)"/></marker></defs>
<g fill="var(--panel, #f1f6fa)" stroke="var(--line, #d9e3ec)">
<rect x="1" y="1" width="398" height="104" rx="12"/>
<rect x="1" y="153" width="398" height="196" rx="12"/>
</g>
<g fill="var(--page, #ffffff)" stroke="var(--accent, #7fb2dc)" stroke-width="1.5">
<rect x="16" y="36" width="176" height="54" rx="8"/>
<rect x="208" y="36" width="176" height="54" rx="8"/>
<rect x="16" y="188" width="112" height="54" rx="8"/>
<rect x="272" y="188" width="112" height="54" rx="8"/>
<rect x="100" y="290" width="200" height="44" rx="8"/>
</g>
<g fill="var(--band, #dbeaf6)" stroke="var(--link, #1a5c9c)" stroke-width="1.5">
<rect x="150" y="188" width="100" height="54" rx="8"/>
<rect x="100" y="397" width="200" height="54" rx="8"/>
</g>
<g fill="none" stroke="var(--link, #1a5c9c)" stroke-width="2" marker-end="url(#publish-arrow)">
<path d="M200 105V186"/>
<path d="M128 215H148"/>
<path d="M272 215H252"/>
<path d="M200 242V288"/>
<path d="M200 349V395"/>
</g>
<g font-weight="700">
<text x="16" y="24" text-anchor="start">My laptop</text>
<text x="16" y="176" text-anchor="start">GitHub Actions</text>
<text x="104" y="60">Post</text>
<text x="296" y="60">Photos</text>
<text x="72" y="212">Layouts</text>
<text x="200" y="220">Eleventy</text>
<text x="328" y="212">Design</text>
<text x="200" y="317">Finished pages</text>
<text x="200" y="421">GitHub Pages</text>
</g>
<g font-size="13" fill="var(--muted, #52667a)">
<text x="104" y="78">a Markdown file</text>
<text x="296" y="78">resized, no GPS data</text>
<text x="72" y="230">Nunjucks</text>
<text x="328" y="230">plain CSS</text>
<text x="200" y="439">tzmh.in</text>
</g>
<g font-size="13" font-weight="700" text-anchor="start" fill="var(--link, #1a5c9c)">
<text x="212" y="134">git push</text>
<text x="212" y="270">build</text>
<text x="212" y="378">deploy</text>
</g>
</svg>
<figcaption>One git push does everything below my laptop.</figcaption>
</figure>

[Eleventy](https://www.11ty.dev) works like a compiler: posts and layouts go in, plain HTML comes out. The first publish took about half a minute.

## When you open tzmh.in

<figure class="diagram">
<svg viewBox="0 0 400 322" role="img" aria-labelledby="visit-title" font-family="Body, system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text, #1b2a3a)">
<title id="visit-title">Your browser asks GoDaddy DNS where tzmh.in is and gets GitHub's address back. It then asks GitHub Pages for the page and gets ready-made HTML.</title>
<defs><marker id="visit-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--link, #1a5c9c)"/></marker></defs>
<path d="M58 40V320M200 40V320M342 40V320" stroke="var(--accent, #7fb2dc)" stroke-width="1.5" stroke-dasharray="4 5"/>
<g fill="var(--band, #dbeaf6)" stroke="var(--link, #1a5c9c)" stroke-width="1.5">
<rect x="1" y="1" width="114" height="40" rx="8"/>
<rect x="143" y="1" width="114" height="40" rx="8"/>
<rect x="285" y="1" width="114" height="40" rx="8"/>
</g>
<g font-weight="700">
<text x="58" y="26">Your browser</text>
<text x="200" y="26">GoDaddy DNS</text>
<text x="342" y="26">GitHub Pages</text>
</g>
<g fill="none" stroke="var(--link, #1a5c9c)" stroke-width="2" marker-end="url(#visit-arrow)">
<path d="M58 98H198"/>
<path d="M200 160H60"/>
<path d="M58 222H340"/>
<path d="M342 284H60"/>
</g>
<g font-size="13" stroke="var(--page, #ffffff)" stroke-width="6" paint-order="stroke" stroke-linejoin="round">
<text x="129" y="88">Where is tzmh.in?</text>
<text x="129" y="150">At GitHub</text>
<text x="200" y="212">Can I have the page?</text>
<text x="200" y="274">Here is the ready-made HTML</text>
</g>
</svg>
<figcaption>GoDaddy only gives directions. GitHub Pages hands over the page.</figcaption>
</figure>

Every page is built before you arrive, so nothing has to be put together while you wait.

## The part that needed patience

Connecting the domain took four `A` records and one `CNAME` in GoDaddy. GitHub's DNS check still failed at first, most likely because the old records hadn't expired everywhere. The settings were right. They just needed time, and the secure padlock followed the same day.

The code is [on GitHub](https://github.com/tush7986/tush7986.github.io) if you want to look around.
