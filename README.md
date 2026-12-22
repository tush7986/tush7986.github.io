# My blog

## Make it yours

1. In `_data/site.json`, set your name, tagline, description, links, and `url` (your domain, such as `https://tzmh.in`).
2. Write your introduction in `content/about.md`.
3. Edit the first post, `content/posts/hello-world.md`. The writing guide next to it is a draft, so only you see it in the preview.
4. To change colours, edit the top of `content/css/style.css`.

## Preview on your computer

You need [Node.js](https://nodejs.org) 22 or later. Run these in this folder:

    npm ci
    npm start

Then open http://localhost:8080. The page updates as you save. After adding a new post, stop the preview with Ctrl+C and run `npm start` again to see it.

## Write a post

    npm run new "My post title"

This creates a draft in `content/posts`. Delete the `draft: true` line when it is ready. Draft pages stay off the site, but anyone can read the draft file if your GitHub repository is public.

## Add photos

    npm run photos my-trip "C:\path\to\photos"

This copies photos into `content/images/my-trip`, resized and without hidden data such as GPS location. Use this command rather than copying files in by hand, because files in a public repository can be downloaded by anyone. It then prints lines to paste into your post.

- **Gallery:** put two or more photo lines together with no blank line between them.
- **Cover:** set `cover` and `coverAlt` at the top of the post.
- **Your photo on the About page:** add `photo: /images/me/photo.jpg` and `photoAlt: Tushar Patel` at the top of `content/about.md`.

The menu is in `_data/menu.json`. The drawings in `content/images/sample` are only for the writing guide; delete both together when you no longer need them.

## Put it online (GitHub Pages, free for public repositories)

1. Sign in to https://github.com and create an empty public repository named exactly `tush7986.github.io`. Don't add a README.
2. In this folder, run these:

       git init -b main
       git add .
       git commit -m "Start my blog"
       git remote add origin https://github.com/tush7986/tush7986.github.io.git
       git push -u origin main

3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions > Publish blog > Run workflow**. An earlier failed run is normal: it started before step 3. When the new run turns green, the blog is at `https://tush7986.github.io`.

After this, every change pushed to `main` publishes automatically. You can also add or edit posts directly on github.com.

## Connect your GoDaddy domain

Do these in order. Adding the domain on GitHub first helps stop anyone else from claiming it there.

1. In the repository, open **Settings > Pages**, enter `tzmh.in` under **Custom domain**, and save.
2. In GoDaddy, open your domain's **DNS** page. Remove any forwarding, and delete the existing **A** record named `@` (often shown as "Parked") and any existing record named `www`. Leave MX and TXT records alone, because email may depend on them.
3. Add these records:

   | Type  | Name | Value              |
   |-------|------|--------------------|
   | A     | @    | 185.199.108.153    |
   | A     | @    | 185.199.109.153    |
   | A     | @    | 185.199.110.153    |
   | A     | @    | 185.199.111.153    |
   | CNAME | www  | tush7986.github.io |

4. Wait for the DNS check in **Settings > Pages** to pass, then tick **Enforce HTTPS**. Each can take up to 24 hours.

You don't need to buy GoDaddy hosting or an SSL certificate.

The DNS values come from [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
