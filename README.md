# New Angle Aerial

Source for https://newangleaerial.com — a static portfolio site for New Angle Aerial.

## Structure
- `index.html` – the single page
- `css/style.css` – styles (colors/spacing are variables at the top)
- `js/main.js` – mobile menu + footer year
- `images/hero/` – hero background
- `images/portfolio/` – web-sized images used by the page (`real-estate.jpg`, `selected-01.jpg`, …) alongside the full-resolution originals

## Swapping a photo
Export a ~1400–2000px wide JPEG (under ~700 KB) and save it over the matching filename.

## Hosting
Served by GitHub Pages from the `main` branch. The `CNAME` file holds the custom domain (`newangleaerial.com`) — don't delete it.
DNS lives at Namecheap: four A records for `@` pointing at GitHub Pages, and a `www` CNAME pointing at `josh384331.github.io`.
