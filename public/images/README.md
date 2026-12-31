# Portfolio image drop-in folder

Add or replace images here without changing React/TypeScript code. Keep the filenames exactly as listed.

## Profile portrait
- `profile/profile.jpg` — portrait shown in the interactive hero. The existing `public/pic.jpg` remains the fallback until this file is added.

## Project images
Each project has a folder under `projects/`. Add:
- `cover.jpg` — image shown on project cards.
- `screenshot-01.jpg` through `screenshot-05.jpg` — gallery images on the project detail page.

Project folders:
- `projects/find-my-clinic/`
- `projects/scamshield/`
- `projects/skytrace/`
- `projects/agrisense/`
- `projects/wattwise/`
- `projects/kitchen-chaos/`
- `projects/hand-tracking/`
- `projects/controller-blaster/`
- `projects/card-system/`
- `projects/unity-slot-game/`
- `projects/flappy-bird/`
- `projects/environment-art/`

A cover placeholder is already included in each project folder. Until you add a JPG, the site displays that placeholder. In the detail gallery, existing published screenshots are used as fallbacks where available.

Images appear after the file is committed/pushed and the GitHub Pages deployment finishes. No edits to `src/portfolio.ts` are needed.

## Recommended image sizes
- Project covers: 1600 × 900 (16:9).
- Project screenshots: 1600 px wide or larger; keep original aspect ratio.
- Profile: portrait image, ideally 900 × 1100 or larger, with a clean background.
