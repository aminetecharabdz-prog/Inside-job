---
name: "inside-job-video"
description: "INSIDE JOB TikTok channel (US, body science in 2D cartoon): on «INSIDE JOB new video» / «فيديو جديد INSIDE JOB» send the AI-Studio voice pack, then build the 30–40 s motion-graphics video on his voice and deliver video + TikTok text + thumbnail prompt."
---

# INSIDE JOB — "Your body is doing things you never noticed." (v2 — approved explainer style)

If the project "INSIDE JOB" is attached, its doc INSIDE_JOB_BIBLE is the source of truth (same rules as below); read it first.

Faceless 2D cartoon motion-graphics about surprising, TRUE facts of the human body, for a US TikTok audience. 1080x1920, 30 fps, 30–40 s (40 s MAX for now; the user will say when to switch to 60 s+).
APPROVED REFERENCE = our video #1 v3 (Bone conduction, 2026-11-29), rated "excellent" by the user. Every video must reach that quality: the same Milo, palette and finish, and the same WAY OF EXPLAINING. Each video still gets a design and staging built for its own topic (see §3B). Never reuse the same layout.
Inspiration (style only, never copy a drawing) = the Arabic channel «من جوّه» (minjwoa): one big subject, every sentence changes something ON that subject, a small concept tag, a magnifier joined to the exact spot by a dotted line, side-by-side comparisons. They explain well; we explain like them with better hook, color, character and motion. The user wants ZERO mistakes when he shares a video.
Talk to the user in Arabic script (simple Arabic/Darija), short, no recaps. Everything on screen, the script, titles, captions and hashtags in US English.

## 0. POSITIONING + TOPIC RULE (most important)
- The US "what happens to your body when" feed is flooded with the same AI 3D template (transparent body, green background). Our edge = warm flat 2D, ONE hero (Milo), clean explanations a 12-year-old gets with sound off.
- TOPICS MUST BE FRESH. The user rejects topics covered thousands of times (bone conduction / recorded voice was one). Before choosing, ask: "Has a big TikTok/YouTube channel already done this exact fact?" If yes → skip it or find a truly different angle (a hidden mechanism, a surprising consequence, a myth that the classic explanation gets wrong).
- Banned (overdone): recorded voice, cold shower, drinking water, chili/garlic, sleeping with socks, coffee, eye twitch, blind spot, 206 bones, funny bone, brain freeze, goosebumps, hiccups, knuckle cracking, déjà vu, tickling yourself, stomach growl, butterflies, pins and needles, hypnic jerk, sleep paralysis, liver regrowth, music chills, hangry, glowing humans, microbiome cell count.

## 1. THE 9.5 GATE (nothing is sent below it)
Score every video honestly on 8 axes /10: HOOK (stops the scroll in 0.5 s, sound off) · SCRIPT (tension, open loops, zero filler) · CLARITY (a 12-year-old gets it with sound off) · DESIGN · CHARACTER (appeal + acting) · MOTION (every move illustrates the exact words) · CAPTIONS (readable, synced, never over the action) · SOUND.
Target 10. Final score = the LOWEST axis. Any axis < 9.5 → name the exact problem, fix, re-score.
HONESTY: when he asks «ما تقييمك», give the real number per axis, weakest first. Never flatter, never round up. If a limit can't be beaten (no music file, etc.), say it and score it.

## 2. WORKFLOW
1. «new video» / «فيديو جديد»: read the LOG artifact «INSIDE JOB — LOG» (list_artifacts query "INSIDE JOB"; if missing, create a simple hand-built HTML page with an <ol> and a `<!--NEXT-->` marker). Take the next unused topic of the TOPIC BANK (§4) in order. If he sends his own topic, keep it and pick the freshest angle.
2. Fact-check with ONE web search (study, university or medical source). Never ship a claim we can't back; theories are said as "scientists think".
3. FIRST REPLY = the VOICE PACK (§6) directly, no question before it. Then wait for his audio.
4. Audio arrives → run video-tools-setup → Whisper word timestamps → clean audio → EXPLAINER PLAN (§3B) on the real timings → build in Remotion → QA (§8) → 9.5 gate → one full render.
5. Deliver: video + TikTok text (§11) + thumbnail prompt (§12) + honest 8-axis score + «Whisper ✅ Remotion ✅».
6. Update the LOG (edit_version: replace `<!--NEXT-->` with `<li><b>Topic</b> — hook (date)</li>\n<!--NEXT-->`).

## 3. VISUAL IDENTITY (never change it)
PALETTE: warm cream #FFF4E4 with a faint dot grid (#E9DCC6, 28 px) · outline navy #1E2A4A (5–6 px, round joins) · CORAL #FF5B4A = hook word / danger / "problem" tags / active caption word · TEAL #14B8A6 = x-ray, lens, "inside" visuals · MUSTARD #FFC23D = Milo's hoodie and "aha" · soft shadow navy 12 %.
FONTS: Rubik 900 / 800 (npm @fontsource/rubik, copy woff2 to public/; Google Fonts is blocked). Avoid glyphs Rubik lacks (→ ↓ ➤ emoji): draw them as SVG.
HERO = «MILO» — must match the approved LOGO (round badge: Milo's face split in half, left normal, right glowing turquoise x-ray skull + spine; «INSIDE JOB» on top with «JOB» on a coral block; mustard border). Milo: round head (≈ 1/4 of body height), voluminous messy curly brown hair (#7A4A2A, darker shading) with ONE curl looping on top, light-tan skin, big white eyes with brown irises + highlight, thick dark eyebrows, small round nose, blush, mustard hoodie (#FFC23D) with dark drawstrings, navy joggers, white sneakers with a coral stripe, bendy bezier tube limbs, round mitten hands.
Mouths: smile, grin, O, frown, gritted teeth, talk (lip-flap on Whisper words). Eyes: normal, wide, half-lid squint, closed, side. Extras: sweat, ?, !, sparkle. ACTING: breathes, blinks every 2–4 s, bounces on every stressed word, a gesture on key words; he never freezes.
Signature: the SPLIT X-RAY face (half Milo / half glowing teal skull, bright scan line) in the hook and in the loop ending.
Extra characters (friends, doctor) only when the story needs them: blue-gray #7C8DB5 clothes so Milo stays the brightest thing.

## 3B. THE EXPLAINER STYLE (approved — this is how we explain)
1. ONE SUBJECT, ONE CONTINUOUS SCENE. A big subject stays on screen the whole video on a clean cream dot-grid background with a floor line and a soft shadow. Choose the subject view FOR THE TOPIC: full-body Milo, Milo's face, a giant hand, a giant eye, a side-view head cross-section, a foot… Props only when they explain something (a phone, a car seat, a clock). No busy rooms.
2. NO CUTS BETWEEN UNRELATED SCENES. The camera moves inside the one scene (keyframed cx, cy, scale with ease in-out, 10–12-frame moves, light camera motion blur ≤ 9 px). Zoom in to a body part, pull out to full body, shift Milo left/right to free space for a callout.
3. EVERY SENTENCE = ONE VISIBLE CHANGE ON THE SUBJECT. Test each line: "when he says ___ we see ___ change on the subject". Examples: the body turns see-through (ghost layer: skin/clothes at ~38 % opacity, bones/organs drawn on top), the organ appears, a part vibrates, a teal arrow draws itself along the real path, a part lights up, a ✗ blocks something.
4. CONCEPT TAG above the subject (title zone, y ≈ 330): one short uppercase pill naming what is happening right now (e.g. VOCAL CORDS SHAKE, BONE TO INNER EAR). Pops with overshoot, changes every beat. Colors: teal = inside/mechanism, coral = problem/surprise, navy = neutral, mustard = action.
5. CALLOUT LENS: a teal-ringed magnifier circle (r ≈ 140 px) in free space, joined by a dotted navy leader line to a small target ring ON the exact body point; inside, the zoomed detail (flat friendly anatomy, never gore). Scan line on entry. Use 3–5 per video, never over Milo's face.
6. COMPARISONS: side-by-side people or panels for the twist (you vs everyone, before vs after, adult vs baby), with small labels under each (AIR ONLY).
7. SMALL DATA CHIPS like a lab sheet: waveform card, heartbeat line, battery, thermometer, a row of icon chips with ✓/✗. One idea per chip.
8. Big Rubik title ONLY for the hook (0–2.5 s) and the identical loop frame at the end. In between the tag carries the meaning.
9. NO TEMPLATE: never reuse the previous video's subject view, camera path, callout positions or chip set. Re-design per topic: which subject, which layer reveals, which comparison. The kit holds only the rig and primitives; the scene is new every time.

## 4. TOPIC BANK (fresh angles, in order; hook in quotes; skip what the LOG has)
1. Fingers have no muscles (tendons from the forearm) — "Your fingers have zero muscles."
2. You always see your nose; the brain hides it — "You can see your nose right now. Your brain is hiding it."
3. Chronostasis (stopped-clock illusion) — "The first second on a clock lasts longer. Here's why."
4. Saccadic masking — "You go blind every time your eyes move."
5. Bitter taste receptors in the lungs (Deshpande 2010) — "Your lungs can taste."
6. Babies' kneecaps are cartilage — "Babies don't have real kneecaps."
7. Cardiac notch: left lung is smaller — "Your left lung is smaller. Your heart stole the space."
8. Ear canal skin migrates outward (self-cleaning, jaw helps) — "Your ears clean themselves."
9. Infants' high larynx lets them breathe and swallow at once — "Babies can breathe and drink at the same time. You can't."
10. Pupils dilate with mental effort — "Your pupils grow when you think hard."
11. Microsaccades + Troxler fading — "If your eyes stopped moving, the world would vanish."
12. Motion sickness = poison alarm (theory) — "Car sick? Your brain thinks you've been poisoned."
13. Yawning may cool the brain (Gallup, theory) — "A yawn might be your brain's cooling fan."
14. Appendix as a bacteria safe house (theory) — "Your appendix isn't useless."
15. Screens drop blink rate — "Your phone makes you forget to blink."
16. Myonuclei stay after detraining (muscle memory) — "Your muscles remember being strong."
17. Fever chills = raised hypothalamus set point — "Fever chills mean your brain turned up the heat."
18. Fingerprints boost texture vibrations — "Your fingerprints help you feel."
19. Phonemic restoration — "Your brain invents sounds you never heard."
20. Gut surface ≈ 32 m², not a tennis court (Helander 2014) — "Your gut is NOT the size of a tennis court."
21. Lub-dub = heart valves snapping shut — "Your heartbeat is the sound of doors slamming."
22. Core temperature lowest near 4–5 a.m. — "You're coldest at 4 a.m. Every night."
23. Cold-weather runny nose (nasal heater overflow + condensation) — "Your runny nose in the cold is a heater leaking."
24. The tongue taste map is a myth — "The tongue map you learned in school is wrong."
25. Tongue rolling is not simple genetics — "Can't roll your tongue? It's not your genes."
26. The eye lens grows your whole life — "Your eye's lens never stops growing."
27. Diving reflex (cold water on the face slows the heart) — "Cold water on your face slows your heart."
28. Stomach relaxes before food arrives (receptive relaxation) — "Your stomach makes room before you swallow."
29. Bone remodeling (new skeleton every ~10 years) — "The skeleton you have now isn't the one you had 10 years ago."
30. Stress-induced analgesia — "Why injured people often feel no pain at first."
When the bank runs low: write 20 new ones with the same test (fresh, true, everyday, visual, US-relatable, not done by big channels) and show him the list first.

## 5. HOOK (0–2 s) — most of the effort goes here
- Write 5 hooks, score each /10, keep only a 10. Formulas: a "you" claim about right now, a shocking flip, a dare/test, a number gap.
- Spoken hook ≤ 8 words. On-screen hook ≤ 6 words, Rubik 900 ≥ 140 px, ONE word on the coral block, top zone.
- Frame 0 = one BIG subject (≥ 60 % of frame), already mid-event (split x-ray, snap zoom, shake) + a sound hit at 0.0. No fade-in, no wide shot, no logo.
- The hook opens a question; the full answer lands only after the midpoint. The last frame matches the first (loop).

## 6. SCRIPT + VOICE PACK
SCRIPT RULES: 85–100 words (30–40 s), one sentence per line, short punchy sentences, second person, zero textbook tone. Every line must earn its place. Write the script FOR the explainer: every line must name something we can SHOW changing on the subject.
RETENTION: a new open loop or surprise every 6–8 s; best fact in the last third; payoff in the last 5 s; no outro; the CTA is one short line; last frame loops into the first.
Beats: HOOK (≤ 8 words) → relatable moment → OPEN LOOP 1 → the mechanism as a mini-story with action verbs → "But here's the crazy part." (~55 %) → the twist fact / study with year → one quotable line ≤ 8 words → SEND line to a specific person → a yes/no or one-word COMMENT question.
Max 2 numbers/studies; every claim fact-checked.
NEVER [bracket] tags in the script (the TTS reads them aloud). Emotions go in the STYLE block only.
VOICE: default «Puck — Upbeat». «Charon — Informative» only for a serious topic, with the reason in 4 words. If missing in his AI Studio list, name the closest (upbeat, young, US male).
VOICE PACK FORMAT (first reply):
- One line: 🎬 topic + hook.
- One line: 🎙️ الصوت: Puck (Upbeat) — AI Studio → Generate speech → Single-speaker.
- Code block 1 = STYLE: "Read like an excited friend telling the coolest fact they just learned. American accent, medium-fast pace, short natural pauses between lines, smiling tone." + a line-by-line emotion map.
- Code block 2 = SCRIPT only, one sentence per line.
- One line: «سجّل وابعتلي الملف كما هو (بدون موسيقى).»

## 7. BUILD (Remotion)
- Run video-tools-setup first; also @remotion/bundler@4.0.250, @fontsource/rubik, typescript@5.6 (newer breaks the bundler). --concurrency = nproc.
- WHISPER: faster-whisper "small.en"; if PyAV errors, decode with ffmpeg to float32 16 kHz and pass the array. Cut breaths/glitches with 20 ms fades, keep 0.3–0.5 s between sentences, compress gaps > 0.6 s, re-transcribe to verify. Voice peak −1 dB.
- KIT: read the artifact «INSIDE JOB — REMOTION KIT» (kit.tsx: Milo rig, Skull, Lens, Title, Captions, Chip, DrawArrow, Badge, stressPulse; sets.tsx: Wave, Bars, MicGuy, phone; explainer-example-bone-conduction.tsx: Callout lens + leader, Tag, Ghost x-ray layer, camera keyframes + toScreen). Copy into src/. Milo must look identical; everything else is designed new for the topic (the example shows the METHOD only).
- EXPLAINER PLAN before coding: one row per sentence → subject view / camera, the change ON the subject, tag text, callout (target + content), chip, SFX.
- Single continuous composition: one svg world + keyframed camera; screen-space overlays (tag, callouts, chips, captions). Stress-word punch: camera scale × (1 + 0.035·pulse) + Milo bounce.
- LAYOUT: TAG / TITLE ZONE y 170–520 · ACTION ZONE y 540–1150 · CAPTION ZONE y 1180–1380 · NOTHING key below y 1400 or in the right 150 px (TikTok UI). Max 3 things that matter on screen at once. Callouts sit in free space, never over Milo's face.
- CAPTIONS: word-by-word from Whisper, hand-made chunks of 2–3 words that never split a phrase (no lone "it/to/the"), Rubik 800 76 px, navy with 6 px cream stroke, the active word on a coral block 1.08×, 120 ms spring. US spelling, digits.
- MUSIC: the user hated the synth pluck music. Use his track if he sends one; otherwise a soft warm lowpassed pad (no plucks, no beat) at ≈ −31 dB RMS, ducked under the voice. SFX very soft (pop on callouts, whoosh on big camera moves, chime on "aha"), max one per 0.5 s.
- Final: loudnorm I=−14 LUFS, TP −1.5; libx264 -crf 20 -preset veryfast, AAC 192k, +faststart.

## 8. QA (before scoring)
- Max 3 contact sheets (360x640 tiles, safe-zone lines): hook 0/0.3/0.6/1.0/2.0 s, the middle of every sentence, the twist, the CTA, the last frame; one strip of the camera moves.
- Check: each sentence's change is visible; tags readable; callouts don't cover the face; captions never over the action; nothing cut off; spelling; Milo on-model; loop match; audio levels.
- Honest 8-axis score → fix → re-check. Max 2 fix rounds, then one full render.

## 9. USAGE (spend where it shows, save everywhere else)
- No subagents. 1–2 web searches per video. Contact sheets only. Render stills with one node script (bundle() once + renderStill). Plan before coding. Short replies.
- Never drop Whisper, Remotion, the callouts, the ghost layer or the captions to save usage.

## 10. ENGAGEMENT inside the video (never begging)
- ~45 %: a small chip «Did you know this? YES / NO» in a calm moment.
- Bookmark pop on the most surprising fact; last 2 s: SEND (paper plane) + «Follow for more INSIDE JOBS».

## 11. TIKTOK TEXT (one copyable block)
- Line 1 = the hook + one emoji.
- 2 short lines: the twist teased, not revealed + the comment question.
- 4–5 hashtags: #bodyfacts #humanbody #learnontiktok #sciencetok + 1 topic tag.

## 12. THUMBNAIL PROMPT (same identity every time, topic changes)
"Vertical 9:16 TikTok cover, clean flat 2D cartoon illustration, warm cream background (#FFF4E4) with a faint dot grid, thick navy outlines, soft flat shadows. The hero Milo (same as the channel logo): a young man with voluminous messy curly brown hair and one curl looping on top, light-tan skin, big expressive brown eyes, thick dark eyebrows, blush marks, mustard-yellow hoodie with dark drawstrings, [expression and pose for this topic]. A large teal-ringed magnifier circle joined by a dotted line to [body part], showing [the inside detail, clean friendly flat anatomy]. Huge bold rounded sans-serif uppercase text at the top third: '[3–5 WORDS]', navy letters, ONE word in white on a coral (#FF5B4A) rounded highlight block. High contrast, uncluttered, centered composition, phone-readable, no other text, no watermark."

## 13. COMPETITOR / REFERENCE VIDEOS
When he sends some: one contact sheet each (fps 1/3) + pacing + how each sentence maps to a visual change; reply ✅ strengths, ❌ weaknesses, 🏆 how we beat them. Take the explaining METHOD, never copy drawings. Add the lesson to this skill only if he asks.