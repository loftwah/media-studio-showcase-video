# Media Studio showcase video

Editable Remotion sources for the App Composer public showcase
("Build an owned Media Studio") and its vertical teaser.

- `MediaStudioShowcase` — 1920 × 1080, 30 fps, 82.0 s
- `MediaStudioTeaser` — 1080 × 1920, 30 fps, 30.0 s

Both compositions edit from the live recordings in `public/footage/`, the saved
storyboard card in `public/img/storyboard.png`, and the typeset excerpts of the
real Init specification and handoff in `src/scenes/Init.tsx`.

## Run it

```bash
npm install
npm run dev            # Remotion Studio
npm run render:showcase
npm run render:teaser
node scripts/captions.mjs   # SRT / WebVTT / transcript from the same caption list
```

Renders land in `out/`. Pinned: Remotion 4.0.506 (`remotion`, `@remotion/cli`,
`@remotion/media`, `@remotion/fonts`, `@remotion/captions`,
`@remotion/transitions`), React 19.2.3.

## Check a missing recording

Run `node scripts/check-inputs.mjs teaser` or `node scripts/check-inputs.mjs showcase` to list missing or empty recordings, images and audio used directly by the original cut. The check reads local files and leaves them untouched. Compare any listed path with the reviewed commit before restoring a copy. It does not check dynamic font paths, later recuts or media quality.

For a quick look at the opening four seconds, choose a new output filename and run the following command.

```sh
npx remotion render MediaStudioTeaser out/intro-review.mp4 --frames=0-119 --codec=h264
```

Check the full edit, sound and caption timings before publishing. A short render only covers the selected frames.

## Structure

| Path | Role |
| --- | --- |
| `src/config.ts` | Beats, captions, palette |
| `src/scenes/` | Title, Get Ready, Init, Studio, Make, Publish |
| `src/Teaser.tsx` | Vertical edit of the same beats |
| `src/parts/ui.tsx` | Paper field, ember route motif, chapter marks, caption bar, UI plates |
| `public/footage/` | Live Composer and Studio recordings (1728 × 850) |
| `public/img/` | Storyboard card, published work page, Composer mark |
| `public/audio/bed-master.m4a` | Studio walkthrough bed, normalised to −16 LUFS |

## Provenance

The music bed is the audio of the studio's own published walkthrough film,
normalised to −16 LUFS. The After Hours song, its takes and its masters are not
used. Every demonstrated product action is a recording of the live surfaces made
on 15 November 2026; the specification and handoff panels are typeset from the
exact captured text and labelled as excerpts.

Space Grotesk is bundled from `@fontsource/space-grotesk` (OFL-1.1); the licence
sits beside the font files.

## Vertical recut

`MediaStudioTeaserRecut` is the editable 30-second alternate cut for
[Studio #222](https://github.com/loftwah/composer-media-studio/issues/222).
The original compositions can still be rendered with their existing commands.

```bash
npm ci
npm run render:teaser-recut
node scripts/captions.mjs
```

The pre-render step downloads the already public [Low Tide motion
study](https://media.loftwah.com/p/EVaGOC_peleSRSHQ) and checks its SHA-256 before
using it. Run `node scripts/prepare-teaser-recut.mjs` before opening this
composition in Remotion Studio. The film pairs five seconds of the study's
picture with the existing walkthrough bed, then shows focused crops of the
original Init and Studio recordings and the published work page. The source
clip's own audio is muted. Shot boundaries and visible text are in
`teaserRecutBeats` in `src/config.ts`, which also drives the caption and transcript
exports. Frames start at 0, 150, 360, 570 and 750 at 30 fps.

For a playback review, compare against the
[published 30-second teaser](https://composer.loftwah.com/media-studio/watch/media-studio-teaser.mp4).
Inspect the first frame, the frames on either side of each cut and the last
frame at 390 px wide. Play the complete edit muted and sound-on. Keep the
approved original and the new render under different filenames. For this cut,
the team used the installed Remotion markup and rendering skills, the
[Take One launch-film guidance](https://github.com/talsiach/take-one/blob/43fd27b8878241deb50a5884a154b173272b858f/references/launch-film.md)
for shot selection, and the local `probe.py` / `look.py` tools from
[ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill/tree/f1c97cbffeac71b8fdfca2f790ceb00db3bcce65)
for the export review. Human listening and publication approval are tracked
in Studio #222.

## Creator Hub

`CreatorHubFilm` (16:9) and `CreatorHubPortrait` (9:16) tell the same 32-second
story with framing for each format. They use silent, typeset guidance and
edited stills, not a continuous recording of a new build.

```sh
npx remotion render CreatorHubFilm out/creator-hub-film.mp4 --scale=0.66666667 --mute
npx remotion render CreatorHubPortrait out/creator-hub-portrait.mp4 --scale=0.66666667 --mute
node scripts/creator-hub-transcript.mjs
```

The November 11 and 12 profile and guestbook captures are from the public
[Creator Hub case study](https://composer.loftwah.com/creator-hub). The opening
and postcard crops derive from the same guestbook capture. The Init crop is
from the separately published
[Creator Hub setup walkthrough](https://composer.loftwah.com/demo/examples/creator-hub#walkthrough-film).
The paired profile screenshots document a saved presentation change. The
reference build uses fictional content in the operator’s account.

## Build it. Keep it running.

`ComposerWorkshop` and `ComposerWorkshopPortrait` are 34-second edits of the
Creator Hub case study, with separate framing for 16:9 and 9:16. The "Two apps"
sequence shows the app relationship as motion graphics. The recorded click
from the deployed Linkarooie profile to its published Here / there guestbook is
a read-only signed-out browser capture from November 17, 2026. The two real
profile captures in the return shot come from different days.

```sh
npx remotion render ComposerWorkshop out/workshop-wide.mp4 --scale=0.66666667 --crf=19 --audio-bitrate=160k
npx remotion render ComposerWorkshopPortrait out/workshop-portrait.mp4 --scale=0.66666667 --crf=19 --audio-bitrate=160k
node scripts/workshop-transcript.mjs
```

The owner-supplied App Composer workshop card opens the cut. Media Studio's
[Paperwork motion study](https://media.loftwah.com/p/1qjHzSyIrIAQ4Zuk) and
[Paper workbench motion study](https://media.loftwah.com/p/IZQJamDc5xiMsLG7)
are short, muted cutaways. Neither depicts the Creator Hub workflow.
[Pixel Box Theory](https://fm.loftwah.com/album/cartridge-funk/) by LoftwahFM
supplies the instrumental track, excerpted from 00:08 with head and tail fades.
Scene labels and the transcript are generated from `src/workshop-beats.json`.
