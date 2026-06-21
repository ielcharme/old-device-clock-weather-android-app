# Design QA: Old Device Clock Weather

Reference: `/Users/lucie/Downloads/IMG_0156.PNG`

Prototype: `http://127.0.0.1:8123/?lat=48.8566&lon=2.3522&demo=1`

Captured screenshot: `/tmp/clock-weather-phone-landscape-preview.png`

## Findings

- P0: none.
- P1: none.
- P2: none.
- P3: the reference image shows only the clock screen inside a photographed laptop, while the prototype intentionally renders just the reusable full-screen display surface for old devices.
- P3: the weather layer is added as a quiet top/bottom information strip because the reference contains no weather UI to copy directly.
- P3: the UI is localized to French by default, per the latest product direction.
- P3: responsive coverage has been added for old Android phones, old iPads, and older tablet screens in portrait and landscape.
- P3: phone usage is now landscape-first; portrait remains a fallback rather than the intended display mode.
- P3: the clock now uses separate digit cards with a fixed visible colon, so a time like `6:54` keeps the middle `:` on screen while only digits animate.

## Result

final result: passed
