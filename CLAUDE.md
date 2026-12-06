# INSIDE JOB — TikTok channel (US, body-science facts, 2D cartoon, hero Milo)

Talk to the user in simple Arabic, short, no recaps. Never flatter: give the real score.
Everything on screen, the script, captions, titles and hashtags is US English.
Save usage: no subagents, no wasted steps, contact sheets only, but never lower the quality.

## Source of truth
- `docs/BIBLE.md` — style, Milo, explainer method, hook, script rules, build, QA, 9.5 gate, TikTok text, thumbnail prompt. Follow it exactly.
- `docs/TOPICS.md` — next topics in order. `docs/LOG.md` — what is already published (never repeat).
- `src/kit.tsx` (Milo rig + primitives, has a `wink` prop), `src/sets.tsx`. Milo must look identical.
- `episodes/03-your-nose/` — last approved episode (code + script + style + Whisper words). Use it for the METHOD only; every video gets a new subject view, camera path, callouts and chips.

## When the user writes "new video" / «فيديو جديد»
1. Take the first topic of `docs/TOPICS.md` not in `docs/LOG.md` (or his own topic). One web search to fact-check.
2. Write 5 hooks, keep a 10/10 one; write the script (85–100 words, one sentence per line) + the STYLE block (bible §6). Voice: Puck (Upbeat).
3. Make the voice yourself — do NOT ask him to record. Use the `gemini-voice` skill (his account): it writes the API key to `~/.gemini_key` (NEVER commit the key; this repo may be public). Then:
   `python tools/tts.py --voice Puck --style episodes/NN-slug/style.txt --script episodes/NN-slug/script.txt --out work/raw.wav`
   If quota/API fails: send him the voice pack (STYLE + SCRIPT) to record in AI Studio instead.
4. Setup (once per session):
   `pip install --break-system-packages -q faster-whisper scipy soundfile && npm i && npx remotion browser ensure`
5. Whisper: `python tools/whisper_words.py work/raw.wav work/w.json` → `python tools/tighten_gaps.py work/raw.wav work/w.json work/voice.wav` → re-run whisper on `work/voice.wav` into `src/words.json` (all words must be right).
6. Explainer plan (one row per sentence), then write `src/Episode.tsx` (export the component + `DUR`; Root imports `./Episode`). Caption chunk sizes `CH` by hand, stress frames `STR` from Whisper.
7. Music + SFX: adapt the SFX frame lists in `tools/mix.py`, run `python tools/mix.py work/voice.wav <seconds>` then `ffmpeg -i public/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 public/mix_n.wav && mv public/mix_n.wav public/mix.wav`. If he sends a music track, use it instead of the pad.
8. QA: `node stills.mjs <frames…>` → one or two contact sheets → fix → honest 8-axis score (bible §1).
9. Render: `npm run render` then `ffmpeg -i out/raw.mp4 -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "out/INSIDE JOB NN - Title.mp4"`.
10. Deliver: video + TikTok text + thumbnail prompt + score per axis. Then save `episodes/NN-slug/` (Episode.tsx, script.txt, style.txt, words.json), add the line to `docs/LOG.md`, remove the topic from `docs/TOPICS.md`, commit and push.
