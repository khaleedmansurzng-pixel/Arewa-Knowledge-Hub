# Arewa Knowledge Hub

A responsive education publication built with React, Vite and React Router. It is deployable to Netlify or Vercel. Article content is stored as JSON in `content/articles/`; Pages CMS provides a Git-based content editor so authorised editors can create, edit and delete articles without a custom database.

## Requirements
- Node.js 20 or newer
- Git and a GitHub repository for the Pages CMS workflow

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build and preview
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Netlify
1. Push this project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Build command: `npm run build`; publish directory: `dist`.
4. Add your custom domain under **Domain management** and follow the DNS instructions.
5. The included `netlify.toml` configures SPA routing and security headers.

## Deploy to Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset: Vite. Build command: `npm run build`; output directory: `dist`.
3. Add the custom domain in Project Settings → Domains and follow the DNS instructions.
4. `vercel.json` configures SPA routing and security headers.

## Article CMS (create, edit and delete)
1. Push the repository to GitHub.
2. Visit [Pages CMS](https://pagescms.org), sign in with GitHub and grant access to this repository.
3. Pages CMS reads `.pages.yml`. Use its **Articles** collection to create, edit or delete JSON article records under `content/articles/`.
4. Commit changes to the production branch. Netlify/Vercel automatically rebuilds and publishes the updated content.

This Git-based CMS workflow requires a GitHub repository and Pages CMS account. Do not expose GitHub credentials in the website. Restrict repository access to trusted editors. The `/admin` route links to Pages CMS; it does not pretend to be a locally authenticated admin panel.

## SEO and domain setup
- Replace `https://arewaknowledgehub.com` in `public/sitemap.xml` and `public/robots.txt` with your real canonical domain before launch.
- Update `src/config.js` with the same domain, site email and contact details.
- Submit `/sitemap.xml` in Google Search Console after deployment.
- Add unique titles, summaries, original article content and suitable images.
- The SPA includes canonical, Open Graph and JSON-LD metadata. For the strongest crawlability and performance at scale, prerender article routes or migrate to an SSR/static-generation framework.

## Google AdSense
- This project includes responsive ad placeholders and `public/ads.txt`.
- In `src/config.js`, add the publisher ID supplied by Google to enable the AdSense script.
- After Google gives you the exact `ads.txt` record, replace the commented example in `public/ads.txt`.
- Add ad slot IDs from your AdSense account in the ad components.
- Ad placement is prepared only. Approval is not guaranteed and is decided by Google.

## Before publishing
- Replace sample contact details and domain.
- Review and adapt the legal pages to your actual business, jurisdiction, data collection, analytics, cookies and advertising practices. These starter pages are not legal advice.
- Check all article facts and update publication dates.
- Add a real contact inbox and test it.
