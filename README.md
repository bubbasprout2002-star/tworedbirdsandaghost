# Two Redbirds and a Ghost — Official Podcast Website

Live site: **https://bubbasprout2002-star.github.io/tworedbirdsandaghost/**

Static, mobile-responsive podcast hub for **Two Redbirds and a Ghost** (hosted by Nic & David).

## Files
- `index.html` — Semantic markup, SEO tags, Open Graph/Twitter cards, and `PodcastSeries` JSON-LD schema
- `styles.css` — Full design system (Cardinals crimson, sunset amber, Ghost volt)
- `app.js` — Episode catalog, search/filter tabs, detail modal, Ghost Power Board, and mailbag composer
- `assets/logo.jpg` — Official show logo
- `robots.txt` & `sitemap.xml` — Search engine crawling and sitemap files
- `.nojekyll` — Tells GitHub Pages to serve static assets directly

## Updating Episodes
Edit the `EPISODES` array in `app.js` and push to `main`. GitHub Pages automatically redeploys within ~1 minute.

## Get Indexed on Google & Bing
1. Open [Google Search Console](https://search.google.com/search-console) and add `https://bubbasprout2002-star.github.io/tworedbirdsandaghost/` (choose **URL prefix**).
2. Verify ownership using the **HTML tag** method (paste the `<meta>` tag into `index.html` and push) or **HTML file** upload.
3. Submit `sitemap.xml` and click **URL Inspection → Request Indexing** on the homepage.
4. Import your verified site into [Bing Webmaster Tools](https://www.bing.com/webmasters) in one click.
5. Add the live URL to your **RSS.com**, **YouTube**, **Instagram**, and **Threads** bios and future episode descriptions.
