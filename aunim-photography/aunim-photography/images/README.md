# Where to put your photos

The site is fully built and works right now — every photo slot shows a soft
beige/teal placeholder with a caption telling you exactly what should go
there. As soon as you drop a real photo in with the **exact file name**
below, it replaces the placeholder automatically. No code changes needed.

Recommended: export photos as `.jpg`, roughly 2000px on the long edge,
under ~500KB each, so the site stays fast.

## Top-level images (used on Home / About)

| File path                     | Used on          | Suggested photo |
|--------------------------------|-------------------|------------------|
| `images/hero.jpg`              | Home hero (full-bleed) | Your strongest, widest editorial shot |
| `images/aunim-portrait.jpg`    | Home intro section | A portrait of Aunim himself |
| `images/about-1.jpg`           | About page | Aunim at work / behind the scenes |
| `images/about-2.jpg`           | About page | Aunim scouting a venue / candid |

## Portfolio images (`images/portfolio/`)

Used on the Home gallery preview and the full Portfolio page.

| File path                          | Category    |
|--------------------------------------|-------------|
| `images/portfolio/dhaka-1.jpg` … `dhaka-6.jpg`         | Dhaka |
| `images/portfolio/denmark-1.jpg` … `denmark-4.jpg`     | Denmark |
| `images/portfolio/destination-1.jpg` … `destination-4.jpg` | Destination |
| `images/portfolio/review-1.jpg` … `review-3.jpg`       | Small circular photos next to testimonials on Home |

## Adding more photos later

To add more portfolio photos beyond the slots above, copy a
`.portfolio-item` block in `portfolio.html`, give it a new image path and
`data-category` (`dhaka`, `denmark`, or `destination`), and it will
automatically show up and filter correctly — no JS changes needed.
