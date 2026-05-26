# `/public/brand/` — Sol-A-Way brand assets

Vite serves everything in `public/` at the root URL, so files dropped
here are available at `/brand/...` paths. The site code references
assets through those paths (see `src/content/solaway.js`).

## How to populate

The source-of-truth assets are inventoried in `brand-assets/MANIFEST.md`
at the repo root. To pull the binaries from sola-way.com:

```bash
cd ../../brand-assets
python download.py
```

Then copy the downloaded files into the sub-folders below using the
exact filenames listed.

> **The sandbox where this redesign was authored could not reach
> sola-way.com (firewalled).** That's why these folders ship empty — they
> need to be populated locally before the demo looks fully branded.

## Expected layout

```
public/brand/
├── logo/
│   ├── solaway-logo.png      ← Africa-outline brand logo, primary
│   └── solaway-logo-300.png  ← square crop for favicon / OG
├── hero/
│   ├── install-pano-9389.webp           ← Landing hero slide 1, About hero
│   ├── install-pano-9399.webp           ← Landing hero slide 2
│   ├── install-residential-9424.webp    ← Landing hero slide 3, Residential service card
│   ├── install-commercial-9434.webp     ← Commercial service card
│   ├── install-delivery-9317.webp       ← (unused — Delivery is a note on Order)
│   ├── solar-panel-cleaning.jpeg        ← Cleaning service card
│   ├── solar-lighting-floodlight.png    ← Lighting service card
│   ├── solar-lighting-night.jpeg        ← Lighting service detail hero
│   └── solar-gadgets-icon.png           ← Gadgets service card
├── portfolio/
│   ├── palmer-house-girls-college.webp
│   ├── falcon-college.jpeg
│   └── residential-1.jpg … residential-11.jpg
└── partners/
    ├── canad-solar.png
    ├── js-solar.png
    ├── py-solar.png
    ├── kodak-solar.png
    ├── srne-solar.png
    ├── green-solar.png
    ├── svolt-solar.png
    ├── cfe-solar.png
    ├── ke-solar.png
    ├── gd-solar.png
    ├── sun-solar.png
    ├── ve-solar.png
    └── pylontech.png            ← added; not in current sola-way.com carousel
```

## Fallback behaviour

Every component that renders these images is built to degrade
gracefully when files are missing — hero sections fall back to a warm
orange gradient, partner logos fall back to a wordmark plate, and the
Logo component renders a CSS/SVG Africa stand-in if the PNG isn't yet
in place. So the site still _looks_ Sol-A-Way even before download.py
runs.

## Adding a company-profile PDF

Drop `Sol-A-Way-Profile.pdf` into `public/brand/` (root, not a sub-folder).
The About page links to it at `/brand/Sol-A-Way-Profile.pdf`.
