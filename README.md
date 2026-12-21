# Trustline Interior & Wood Works - Landing Page

Black + gold single page website. Pure HTML, CSS and JS (no build tools).

## Files

- `index.html` - page, SEO tags and local business schema
- `style.css` - theme, layout, animations
- `script.js` - menu, reveal, counters, card click, slideshow, WhatsApp links

## Images to upload (same folder as index.html)

| File | Size | Use |
|------|------|-----|
| `logo.png` | transparent PNG | navbar, footer, favicon |
| `hero.jpg` | 19:6 wide | full hero background (keep subject in the centre, sides crop on mobile) |
| `cash-counter.jpg` | 16:9 | service card |
| `floating-wall.jpg` | 16:9 | service card |
| `office-furniture.jpg` | 16:9 | service card |
| `fall-ceiling.jpg` | 16:9 | service card |
| `cladding.jpg` | 16:9 | service card |
| `partition.jpg` | 16:9 | service card |
| `wooden-doors.jpg` | 16:9 | service card |
| `storage-rack.jpg` | 16:9 | service card |
| `drawer-unit.jpg` | 16:9 | service card |
| `about.jpg` | 16:9 | About section image |
| `gallery-1.jpg` to `gallery-10.jpg` | 16:9 | real work slideshow |

Images can be `.jpg`, `.jpeg`, `.png` or `.webp`. The page finds the right file type by itself, but the file names must match exactly (lowercase, no spaces).

## Edit later

- WhatsApp number and default message: top of `script.js`
- Reviews: the 3 reviews in `index.html` are samples. Replace with real client reviews before going live.
- Gallery alt text: change `alt` of each gallery image to describe the real photo (better SEO).
- "Contact Developer" link in the footer: delete the `<a class="dev">` line if not needed.

## SEO to-do after the domain is live

1. Add `<link rel="canonical" href="https://YOURDOMAIN/">` in `<head>`
2. Add `<meta property="og:image" content="https://YOURDOMAIN/hero.jpg">`
3. Add `"url"` to the JSON-LD schema in `index.html`
4. Create a Google Business Profile with the same name, address and phone
5. Submit the site in Google Search Console

## Section colours

White sections have the `light` class in `index.html` (stats, about, gallery). Remove or add `light` on a `<section>` to switch it between white and black.
