# B9 review record — stickman-starting-early-9x16.mp4

- Style: B9 · Whiteboard Animation, native 9:16 (1080×1920, 30 fps), 42.6 s
- Script: user-approved "Why starting early beats saving more" (Emma vs Leo). Figures computed at 7%/yr: Emma $12k → ~$140k, Leo $36k → ~$122k (shown on canvas as "(7%/yr)").
- Status: **ready_for_user_review** — internally checked, NOT user-accepted.

## What was actually checked

| Check | Method | Result |
|---|---|---|
| Single pen (no concurrent writing) | `b9_check_stroke_schedule.py` on `strokes.json` (238 real path events) | 0 overlaps — see `stroke-schedule-review.json` |
| Drawing tied to speech | scheduler vs ElevenLabs word timestamps (`plan.json`) | max start lag 0.89 s (Leo/coins at the opening); no scene overruns its cut |
| Inactivity | gaps between ink/drag events | longest 2.0 s (12.4–14.4 s); ending holds 3.7 s on the completed canvas |
| Editor drag | encoded frames 26.6–28.6 s at 6 fps, cropped | the drawn snowball is selected (box + handles + cursor), moved continuously down the slope, lands, UI released; no duplicate/teleport |
| Captions | 22 static gray handwritten single-line cues from real word timings; width ≤ 320 logical px enforced | readable in encoded frames; `captions-en.srt` sidecar |
| Layout / legibility | 1 fps contact sheet of the encoded MP4 + full-res end frames of each scene | labels readable; diagram never under the caption band |
| Audio | ebur128 / volumedetect on the encoded MP4 | −15.2 LUFS integrated, peak −1.4 dBFS; music ≈15 dB under voice; 6 sparse cues |

## Honest limitations

- **No normal-speed playback with sound was performed by the agent** (no player/speakers in this environment). Pen rhythm, drag perceptibility and the mix were judged from frame sequences and measurements only. Please watch/listen on a phone before publishing.
- Handwritten alphabet is a project-local single-stroke pen alphabet authored here (the original B9 pen alphabet is not bundled); it is not pixel-identical to V29/V30.
- Music is the bundled CC BY track "Easy Lemon" instead of the B9 default "Tiptoes" (unavailable here) — user choice. See `music-credits.md`.
- `completeness-review.json` was initialized by the shared gate script and intentionally left `not_checked`, because its pass requires actual playback/listening evidence.
