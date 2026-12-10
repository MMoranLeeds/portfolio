# Huugo shopping demonstration

The product demo appears immediately after the Huugo case-study summary, before
“At a glance”. The original standalone launch film remains in its existing section.

## Add and optimise the recording

Save the supplied recording as:

```text
src/assets/videos/original/huugo-shopping-demo.mp4
```

From the portfolio root, run the existing FFmpeg optimiser using its new npm alias:

```bash
npm run videos:optimise
```

It processes every original MP4 in that directory, keeps the originals, and writes
the corresponding optimised files into `public/videos/`. This demo is referenced at
`/videos/huugo-shopping-demo.mp4`. The default encode caps dimensions at 1280 pixels,
uses H.264 and enables fast-start playback. FFmpeg must be installed locally.

For a sharper encode, at the cost of a larger file:

```bash
npm run videos:optimise -- 22
```

The standard build currently optimises images automatically. Video optimisation
is a separate local command, so commit the optimised MP4 in `public/videos/`
before deploying. The originals directory is already ignored by Git. Neither
version of the MP4 is included in this update download.

The poster is generated as `src/assets/images/dist/covers/huugo-shopping-demo-960.avif` from `public/images/huugo-shopping-demo.webp`, extracted from
the actual recording. It loads eagerly. The silent demo automatically plays when at least half the player
is visible, provided neither system nor portfolio settings request reduced motion
and data saving is not enabled. Otherwise the poster retains a Play button.
Autoplay failure also restores manual playback.

Playback uses the browser’s native video controls, including play/pause, seek
and fullscreen. There is no additional playback button beneath the video. Explicit pauses are preserved when scrolling away and
back. Playback pauses when out of view or the tab is hidden; completion leaves a
native replay option and never loops. Automatic playback does not move keyboard focus.
The existing introduction player pauses its preview while another video plays.
Other case-study videos keep their existing manual playback behaviour.

## Written alternative

The recording is approximately 56 seconds long and has no audio track. Its reviewed
visual description is in `heroVideo.transcript` in
`src/data/projects/huugo-from-fruugo/index.ts`, available through “Read a description
of the demo”. It is separate from the original launch film’s existing captions.
There is no speech-caption file to generate for this silent recording.

If the recording changes, review the description, duration label and poster too.
If narration is added, follow `docs/video-transcripts.md` to register the new film
and publish reviewed captions.

## Check before deployment

```bash
npm run type-check
npm run build
npm run test:static
```

Check playback, the written description and fullscreen viewing on desktop and
mobile. The recording demonstrates one historical shopping example, rather than
current product availability or guaranteed delivery dates.

## Curated character variants

The creative-workflow section includes eight individually labelled and enlargeable
examples, in four columns on wider layouts and two columns on narrow screens.
The original supplied PNGs are in `src/assets/images/original/huugo/`, with filenames
starting `variant-`. The existing image optimiser creates responsive AVIF copies
when running `npm run dev` or `npm run build`; it can also be run directly:

```bash
npm run images:optimise
```

| Example                    | Why it was selected                                                         |
| -------------------------- | --------------------------------------------------------------------------- |
| Finnish dark-season safety | Strong high-visibility colour contrast and a practical seasonal need.       |
| Finnish winter tyres       | A distinct motoring category with recognisable product accessories.         |
| Finnish winter swimming    | A locally relevant activity rather than a generic seasonal outfit.          |
| Finnish Independence Day   | National colours, flag and candle show cultural adaptation.                 |
| UK autumn planting         | Green workwear and gardening tools broaden the product categories.          |
| UK Halloween               | Purple hat and pumpkin provide an immediately recognisable occasion.        |
| UK baking                  | Chef’s hat, apron and cake express the activity without programme branding. |
| UK Black Friday            | Black and gold accessories demonstrate promotional adaptation.              |

The gallery does not imply that every supplied iteration was published. It shows
selected generated examples, each with its market context and an explanation.
