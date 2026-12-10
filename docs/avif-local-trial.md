# AVIF-only local trial

This patch changes generated raster imagery from WebP to AVIF throughout the
application: responsive project images, profile images, card wallpapers, mobile
previews, image enlargements, share-studio defaults and the Huugo demo poster.
Original source files, SVGs, video files and PNG/JPEG social-preview exports stay
in their existing formats. Public source images can remain in the build output,
but the application's image references use their generated AVIF versions.

## Run locally

Extract the update into the portfolio root, then run:

```bash
npm run images:optimise
npm run dev
```

The first command creates AVIFs and replaces the old generated WebP directory.
Keep originals in `src/assets/images/original/` and `public/images/`. The first
AVIF run is slower than a WebP run. Following runs reuse unchanged encodes via
`src/assets/images/dist/optimisation-cache.json`. Changes to a source file,
quality settings, output dimensions or Sharp version invalidate the relevant
cache. Missing generated images are rebuilt. Do not edit the generated files.

There are no new dependencies. The existing Sharp installation supplies AVIF
encoding. Your existing npm commands and automatic predev/prebuild hooks remain.

## Settings to compare

The AVIF options are in `scripts/optimise-images.mjs`:

```js
const options = {
  quality: detailed ? 70 : 60,
  effort: 4,
  chromaSubsampling: '4:4:4',
}
```

Detailed screenshots, cards and interface previews use 70. Artwork, character
variants and the portrait use 60. These are trial settings, not a guarantee of
identical perceived quality to the previous WebP encodes. Increasing quality
can erase or reverse the file-size saving. Keep `4:4:4` while comparing coloured
text and interface edges. Higher effort increases encoding work.

## Validate and measure

```bash
npm run build
npm run test:static
npm run preview
```

Use the production preview for performance comparisons, rather than the dev
server. Record the WebP baseline before applying the patch, or use the separate
rollback download to restore it. In browser developer tools:

1. Use the same viewport, browser, throttling and cache settings for both versions.
2. Disable the network cache and filter requests to images.
3. Compare transferred bytes, image request sizes and Largest Contentful Paint.
4. Repeat each load several times; one timing can be affected by unrelated work.
5. Compare the same scroll position. Lazy-loaded images below it are not part of
   the initial page download. Do not equate all generated image sizes with a
   visitor's page-load size.
6. Inspect screenshot text, borders, fine icons, portrait detail, transparent edges
   and gradients at the intended display size and in image enlargements.
7. Check the homepage, all eight studies, the CV and the local share-image studio.

Static verification now checks the AV1 compression inside generated AVIF files,
responsive widths and AVIF application references. SVG images remain supported.

## Compatibility

This is deliberately AVIF-only. Browsers without AVIF support will not display
these raster images; there is no WebP fallback in this trial. Global support
figures do not establish the browser mix of your particular recruiters. This
patch does not deploy anything, so you can decide after local testing.

Social-preview PNG/JPEG files remain suitable for sharing services independently
of the application's image format. The share studio can still import PNG, JPEG
and WebP sources; its built-in examples now use AVIF.

## Revert

The separate WebP rollback ZIP restores exactly the existing files changed by
this trial. Extract it over the same project, then regenerate and rebuild:

```bash
npm run images:optimise
npm run build
npm run test:static
```

The restored optimiser recreates WebP outputs and metadata from the unchanged
originals. The trial documentation can be removed if you no longer want it.
Do not use a broad Git reset to revert unrelated work.

## Measurements from this trial

At the selected settings, the same 432 generated variants totalled 14,736,078
bytes as WebP and 11,356,484 bytes as AVIF, a 22.9% reduction. This includes every
responsive size and is not the download size of any individual page.
The cold encode took 274.6 seconds on this environment; the following unchanged
run reused all 432 outputs in about 0.2 seconds. Your machine and CI will differ.

A Chromium production-preview comparison at 1440 × 1000, with reduced motion
set to isolate image changes, observed these local static-resource totals:

| Route            |    WebP version |    AVIF version | Reduction |
| ---------------- | --------------: | --------------: | --------: |
| Homepage         |   845,163 bytes |   730,840 bytes |     13.5% |
| Huugo case study | 1,354,709 bytes | 1,199,188 bytes |     11.5% |

These sum the uncompressed on-disk sizes of resources requested during the same
initial-load observation, including scripts, styles, fonts and images. They are
not measured compressed transfer sizes, loading-time improvements or Lighthouse
scores. Lazy loading, caching, viewport, autoplay and server compression affect
real visits. Check the visual quality and performance locally before choosing
to deploy.
