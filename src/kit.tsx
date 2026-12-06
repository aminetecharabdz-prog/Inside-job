// INSIDE JOB — REMOTION KIT v1 (Milo rig, XrayLens, Title, Captions, Chips, cam, sets, waves)
import React from 'react';
import {AbsoluteFill, interpolate, Easing, staticFile, continueRender, delayRender} from 'remotion';

export const FPS = 30;
export const C = {
  cream: '#FFF4E4', dot: '#E9DCC6', navy: '#1E2A4A', coral: '#FF5B4A', teal: '#14B8A6', mustard: '#FFC23D',
  mustardD: '#E3A21F', hair: '#7A4A2A', hairD: '#5A341C', skin: '#F2C49B', skinD: '#DFA67C', jog: '#2E3D6B',
  gray: '#7C8DB5', grayD: '#5E6E96', white: '#FFFFFF', brow: '#3A2414', iris: '#6B3E1E', mouth: '#7A1F2B', tongue: '#F27A7A',
};
export const SCX = 480; // screen x center (right 150 px kept clear)
export const SCY = 845; // action-zone center

// ---------- fonts ----------
let fontsReady = false;
export const loadFonts = () => {
  if (fontsReady || typeof document === 'undefined') return;
  fontsReady = true;
  const h = delayRender('fonts');
  const a = new FontFace('Rubik', `url(${staticFile('r900.woff2')})`, {weight: '900'});
  const b = new FontFace('Rubik', `url(${staticFile('r800.woff2')})`, {weight: '800'});
  Promise.all([a.load(), b.load()]).then((fs) => { fs.forEach((f) => (document as any).fonts.add(f)); continueRender(h); });
};

// ---------- math ----------
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const eo = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const eio = (t: number) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
// overshoot spring 0..1 (back-out)
export const pop = (f: number, d = 10) => { const t = clamp(f / d); const c = 2.2; return t >= 1 ? 1 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
// keyframes: [[frame, value], ...] eased in-out
export const kf = (f: number, keys: [number, number][], ease = eio) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i], [b, vb] = keys[i + 1];
    if (f <= b) return va + (vb - va) * ease((f - a) / (b - a));
  }
  return keys[keys.length - 1][1];
};
export const kfp = (f: number, keys: [number, [number, number]][]) => [
  kf(f, keys.map(([k, v]) => [k, v[0]] as [number, number])), kf(f, keys.map(([k, v]) => [k, v[1]] as [number, number])),
] as [number, number];
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- words / lip-sync ----------
export type Word = [string, number, number];
export const speakingAt = (words: Word[], g: number) => { const t = g / FPS; return words.some((w) => t >= w[1] - 0.03 && t < w[2] - 0.02); };

// ---------- primitives ----------
export const Tube: React.FC<{d: string; w: number; c: string; o?: number}> = ({d, w, c, o = 11}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={C.navy} strokeWidth={w + o} />
    <path d={d} stroke={c} strokeWidth={w} />
  </g>
);
export const DotGrid: React.FC<{x?: number; y?: number; w?: number; h?: number; bg?: string; id?: string}> = ({x = -600, y = -400, w = 2400, h = 2800, bg = C.cream, id = 'dg'}) => (
  <g>
    <defs><pattern id={id} width={28} height={28} patternUnits="userSpaceOnUse"><circle cx={14} cy={14} r={2.6} fill={C.dot} /></pattern></defs>
    <rect x={x} y={y} width={w} height={h} fill={bg} />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
  </g>
);
export const Shadow: React.FC<{x: number; y: number; rx: number; ry?: number}> = ({x, y, rx, ry = rx * 0.18}) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={C.navy} opacity={0.12} />
);
export const Particles: React.FC<{f: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; c?: string; o?: number; seed?: number}> = ({f, n = 22, x0 = 0, x1 = 1080, y0 = 200, y1 = 1500, c = '#FFFFFF', o = 0.5, seed = 1}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const r = rnd(i + seed * 100); const sp = 0.4 + rnd(i + 7 + seed) * 0.9; const h = y1 - y0;
    const y = y1 - ((r * h + f * sp * 1.4) % h); const x = x0 + rnd(i * 3 + seed) * (x1 - x0) + Math.sin(f / 30 + i) * 14;
    return <circle key={i} cx={x} cy={y} r={2 + rnd(i * 5) * 4} fill={c} opacity={o * (0.4 + 0.6 * Math.sin(f / 20 + i) ** 2)} />;
  })}</g>
);
// travelling sound arcs from (x,y) in direction ang (deg)
export const SoundArcs: React.FC<{f: number; x: number; y: number; ang?: number; c?: string; n?: number; len?: number; w?: number; spread?: number; speed?: number}> = ({f, x, y, ang = 0, c = C.navy, n = 3, len = 260, w = 9, spread = 34, speed = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} fill="none" strokeLinecap="round">
    {Array.from({length: n}).map((_, i) => {
      const p = ((f * 0.035 * speed + i / n) % 1); const r = 20 + p * len; const a = spread * Math.PI / 180;
      return <path key={i} d={`M ${r * Math.cos(-a)} ${r * Math.sin(-a)} A ${r} ${r} 0 0 1 ${r * Math.cos(a)} ${r * Math.sin(a)}`} stroke={c} strokeWidth={w} opacity={Math.sin(p * Math.PI) * 0.95} />;
    })}
  </g>
);
export const Check: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C.teal}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={34} fill={c} stroke={C.navy} strokeWidth={6} /><path d="M -15 1 L -4 13 L 17 -12" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
export const Cross: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={34} fill={C.coral} stroke={C.navy} strokeWidth={6} /><path d="M -12 -12 L 12 12 M 12 -12 L -12 12" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>
);
export const Label: React.FC<{x: number; y: number; t: string; s?: number; bg?: string; fg?: string; size?: number}> = ({x, y, t, s = 1, bg = '#fff', fg = C.navy, size = 38}) => {
  const w = t.length * size * 0.66 + 44;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={size * 0.95} fill={bg} stroke={C.navy} strokeWidth={5} />
    <text x={0} y={size * 0.36} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={size} fill={fg}>{t}</text>
  </g>);
};

// ---------- skull (front view, ~r100) ----------
export const Skull: React.FC<{glow?: boolean; jaw?: number}> = ({glow, jaw = 0}) => {
  const bone = glow ? 'none' : '#FBF3E2'; const ln = glow ? '#9BFFF1' : C.navy; const sw = glow ? 7 : 6;
  return (<g strokeLinejoin="round" strokeLinecap="round">
    {glow && <path d="M -82 -8 C -92 -118 92 -118 82 -8 C 80 22 62 42 52 56 L 47 70 L -47 70 L -52 56 C -62 42 -80 22 -82 -8 Z" fill="#9BFFF1" opacity={0.16} />}
    <path d="M -82 -8 C -92 -118 92 -118 82 -8 C 80 22 62 42 52 56 L 47 70 L -47 70 L -52 56 C -62 42 -80 22 -82 -8 Z" fill={bone} stroke={ln} strokeWidth={sw} />
    <ellipse cx={-32} cy={2} rx={23} ry={21} fill={glow ? '#0B3433' : C.navy} stroke={ln} strokeWidth={glow ? 5 : 0} />
    <ellipse cx={32} cy={2} rx={23} ry={21} fill={glow ? '#0B3433' : C.navy} stroke={ln} strokeWidth={glow ? 5 : 0} />
    <path d="M 0 22 L -10 42 L 10 42 Z" fill={glow ? '#0B3433' : C.navy} stroke={ln} strokeWidth={glow ? 4 : 0} />
    <g transform={`translate(0 ${jaw})`}>
      <path d="M -44 72 L -40 96 C -20 110 20 110 40 96 L 44 72" fill={bone} stroke={ln} strokeWidth={sw} />
      {[-30, -15, 0, 15, 30].map((x) => <line key={x} x1={x} y1={74} x2={x} y2={90} stroke={ln} strokeWidth={4} />)}
    </g>
    <path d="M -46 72 L 46 72" stroke={ln} strokeWidth={4} />
    {[-28, -14, 0, 14, 28].map((x) => <line key={x} x1={x} y1={58} x2={x} y2={71} stroke={ln} strokeWidth={4} />)}
    <path d="M -60 -60 C -30 -80 30 -80 60 -60" stroke={ln} strokeWidth={4} fill="none" opacity={0.5} />
  </g>);
};

// ---------- MILO ----------
export type Mouth = 'smile' | 'grin' | 'o' | 'frown' | 'grit' | 'talk';
export type Eyes = 'normal' | 'wide' | 'squint' | 'closed' | 'side';
export type HeadP = {f: number; g?: number; mouth?: Mouth; eyes?: Eyes; brow?: number; talking?: boolean; look?: [number, number];
  xray?: number; xrayGlow?: number; hairType?: 'curly' | 'short' | 'bun'; skin?: string; hairC?: string; blush?: number; tilt?: number; id?: string; wink?: boolean};

const hairBlobs = (type: string) => {
  if (type === 'short') return [[-95, -60, 50], [-50, -100, 55], [5, -112, 58], [60, -100, 55], [100, -60, 48]];
  if (type === 'bun') return [[-100, -40, 52], [-60, -95, 58], [0, -112, 62], [60, -95, 58], [100, -40, 52], [0, -185, 48], [-118, 30, 40], [118, 30, 40]];
  return [[-128, -10, 50], [-118, -70, 56], [-75, -118, 60], [-15, -138, 62], [48, -130, 60], [100, -100, 56], [130, -45, 52], [132, 10, 44], [-132, 40, 38]];
};

export const MiloHead: React.FC<HeadP> = ({f, g = f, mouth = 'smile', eyes = 'normal', brow = 0, talking = false, look = [0, 0], xray = 0, xrayGlow = 1, hairType = 'curly', skin = C.skin, hairC = C.hair, blush = 1, tilt = 0, id = 'm', wink = false}) => {
  const r = 120;
  const blinkPh = (g + (id.length * 17)) % 96; const blink = eyes !== 'closed' && blinkPh < 4;
  const E = blink ? 'closed' : eyes;
  const blobs = hairBlobs(hairType);
  const hairD = hairC === C.hair ? C.hairD : '#1E1410';
  let M: React.ReactNode;
  const mm = talking ? (['talkA', 'talkB', 'talkC'] as const)[Math.floor(rnd(Math.floor(g / 3)) * 3)] : mouth;
  const open = (rx: number, ry: number) => (<g><ellipse cx={0} cy={62} rx={rx} ry={ry} fill={C.mouth} stroke={C.navy} strokeWidth={6} />
    <ellipse cx={0} cy={62 + ry * 0.45} rx={rx * 0.55} ry={ry * 0.4} fill={C.tongue} /></g>);
  if (mm === 'talkA') M = open(20, 11); else if (mm === 'talkB') M = open(25, 21); else if (mm === 'talkC') M = open(31, 14);
  else if (mm === 'smile') M = <path d="M -36 52 Q 0 86 36 52" stroke={C.navy} strokeWidth={7} fill="none" strokeLinecap="round" />;
  else if (mm === 'frown') M = <path d="M -30 80 Q 0 56 30 80" stroke={C.navy} strokeWidth={7} fill="none" strokeLinecap="round" />;
  else if (mm === 'o') M = open(19, 27);
  else if (mm === 'grit') M = (<g><rect x={-42} y={48} width={84} height={32} rx={13} fill="#fff" stroke={C.navy} strokeWidth={6} />
    <line x1={-42} y1={64} x2={42} y2={64} stroke={C.navy} strokeWidth={4} />{[-21, 0, 21].map((x) => <line key={x} x1={x} y1={48} x2={x} y2={80} stroke={C.navy} strokeWidth={4} />)}</g>);
  else M = (<g><path d="M -46 48 Q 0 118 46 48 Z" fill={C.mouth} stroke={C.navy} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -38 52 L 38 52 L 32 62 Q 0 68 -32 62 Z" fill="#fff" /><ellipse cx={0} cy={86} rx={20} ry={9} fill={C.tongue} /></g>);
  const eye = (cx: number, side: number) => {
    const ry = E === 'wide' ? 42 : 36; const ir = E === 'wide' ? 15 : 18;
    const lx = look[0] * 10 + (E === 'side' ? 12 : 0), ly = look[1] * 8;
    if (E === 'closed' || (wink && cx < 0)) return <path key={cx} d={`M ${cx - 26} -2 Q ${cx} 16 ${cx + 26} -2`} stroke={C.navy} strokeWidth={7} fill="none" strokeLinecap="round" />;
    if (E === 'squint') return (<g key={cx}><ellipse cx={cx} cy={4} rx={30} ry={24} fill="#fff" stroke={C.navy} strokeWidth={6} /><circle cx={cx + look[0] * 8} cy={10} r={14} fill={C.iris} /><circle cx={cx + look[0] * 8} cy={10} r={7} fill={C.navy} />
      <path d={`M ${cx - 34} 6 A 34 30 0 0 1 ${cx + 34} 6 Z`} fill={skin} stroke={C.navy} strokeWidth={6} strokeLinejoin="round" /></g>);
    return (<g key={cx}><ellipse cx={cx} cy={-4} rx={30} ry={ry} fill="#fff" stroke={C.navy} strokeWidth={6} />
      <circle cx={cx + lx} cy={0 + ly} r={ir} fill={C.iris} /><circle cx={cx + lx} cy={ly} r={ir * 0.5} fill={C.navy} />
      <circle cx={cx + lx + 6} cy={ly - 8} r={6} fill="#fff" /></g>);
  };
  const by = -58 - brow * 14 - (E === 'wide' ? 10 : 0);
  const xr = 'xr' + id;
  return (
    <g transform={`rotate(${tilt})`}>
      {/* hair back */}
      <g>{blobs.map(([x, y, rr], i) => <circle key={'o' + i} cx={x} cy={y} r={rr + 6} fill={C.navy} />)}
        {blobs.map(([x, y, rr], i) => <circle key={'h' + i} cx={x} cy={y} r={rr} fill={hairC} />)}
        {blobs.map(([x, y, rr], i) => <circle key={'s' + i} cx={x + rr * 0.15} cy={y + rr * 0.25} r={rr * 0.55} fill={hairD} opacity={0.35} />)}</g>
      {/* ears */}
      {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 118} cy={10} rx={26} ry={34} fill={skin} stroke={C.navy} strokeWidth={6} /><path d={`M ${s * 116} 0 Q ${s * 128} 12 ${s * 116} 24`} stroke={C.skinD} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
      {/* face */}
      <ellipse cx={0} cy={0} rx={r} ry={r * 1.02} fill={skin} stroke={C.navy} strokeWidth={6} />
      {/* fringe */}
      {hairType !== 'bun' && <g>{[[-78, -92, 40], [-30, -108, 44], [22, -108, 44], [72, -94, 40]].map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr} fill={hairC} />)}
        <path d="M -112 -60 Q -80 -50 -60 -72 Q -30 -56 0 -76 Q 30 -56 60 -72 Q 85 -52 112 -62" stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
      {hairType === 'curly' && <path d="M -6 -186 C -48 -236 40 -268 34 -222 C 30 -196 -6 -204 4 -228" stroke={C.navy} strokeWidth={26} fill="none" strokeLinecap="round" />}
      {hairType === 'curly' && <path d="M -6 -186 C -48 -236 40 -268 34 -222 C 30 -196 -6 -204 4 -228" stroke={hairC} strokeWidth={15} fill="none" strokeLinecap="round" />}
      {/* features */}
      {eye(-44, -1)}{eye(44, 1)}
      <path d={`M -72 ${by + 4} Q -46 ${by - 8 - brow * 4} -20 ${by + 2}`} stroke={C.brow} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M 20 ${by + 2} Q 46 ${by - 8 - brow * 4} 72 ${by + 4}`} stroke={C.brow} strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={26} rx={13} ry={10} fill={C.skinD} />
      <ellipse cx={-74} cy={34} rx={21} ry={11} fill={C.coral} opacity={0.32 * blush} />
      <ellipse cx={74} cy={34} rx={21} ry={11} fill={C.coral} opacity={0.32 * blush} />
      {M}
      {/* split x-ray */}
      {xray > 0 && (<g>
        <defs><clipPath id={xr}><rect x={200 - 200 * xray} y={-330} width={420} height={720} /></clipPath></defs>
        <g clipPath={`url(#${xr})`}>
          <rect x={-220} y={-330} width={440} height={720} fill="none" />
          <g>{blobs.map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr + 6} fill="#0B3433" />)}</g>
          <ellipse cx={118} cy={10} rx={30} ry={38} fill="#0B3433" />
          <ellipse cx={0} cy={0} rx={r + 3} ry={r * 1.02 + 3} fill="#0E4A48" stroke="#5FF3E1" strokeWidth={6} />
          <ellipse cx={0} cy={0} rx={r * 0.9} ry={r * 0.92} fill="#14B8A6" opacity={0.18 * xrayGlow} />
          <g transform="translate(0 -6) scale(1.12)"><Skull glow /></g>
        </g>
        <line x1={200 - 200 * xray} y1={-300} x2={200 - 200 * xray} y2={250} stroke="#B9FFF6" strokeWidth={26} opacity={0.4} />
        <line x1={200 - 200 * xray} y1={-300} x2={200 - 200 * xray} y2={250} stroke="#FFFFFF" strokeWidth={7} />
      </g>)}
    </g>
  );
};

export type MiloP = HeadP & {x: number; y: number; s?: number; arms?: {l: [number, number]; r: [number, number]}; lean?: number; phone?: boolean;
  bounce?: number; hoodie?: string; hoodieD?: string; extras?: ('sweat' | 'q' | 'ex' | 'spark')[]; headTilt?: number; flip?: boolean; phoneScreen?: React.ReactNode};
export const ARMS = {
  idle: {l: [-150, -330], r: [150, -330]} as {l: [number, number]; r: [number, number]},
  phone: {l: [-150, -330], r: [70, -520]} as any,
  phoneUp: {l: [-150, -330], r: [110, -600]} as any,
  ears: {l: [-122, -712], r: [122, -712]} as any,
  point: {l: [-150, -330], r: [270, -570]} as any,
  shrug: {l: [-235, -560], r: [235, -560]} as any,
  finger: {l: [-150, -330], r: [190, -780]} as any,
  hips: {l: [-170, -380], r: [170, -380]} as any,
  chin: {l: [-150, -330], r: [40, -610]} as any,
};
export const Milo: React.FC<MiloP> = (p) => {
  const {x, y, s = 1, f, arms = ARMS.idle, lean = 0, phone = false, bounce = 0, hoodie = C.mustard, hoodieD = C.mustardD, extras = [], headTilt = 0, flip = false} = p;
  const br = Math.sin(f / 18) * 4; const sq = 1 + bounce * 0.05;
  const arm = (side: number, h: [number, number]) => {
    const sx = side * 108, sy = -532; const [hx, hy] = h; const mx = (sx + hx) / 2, my = (sy + hy) / 2;
    let px = -(hy - sy), py = hx - sx; const L = Math.hypot(px, py) || 1; px /= L; py /= L; if (px * side < 0) { px = -px; py = -py; }
    const bend = 46; const d = `M ${sx} ${sy} Q ${mx + px * bend} ${my + py * bend} ${hx} ${hy}`;
    return d;
  };
  const al = arms.l, ar = arms.r;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
      <Shadow x={0} y={4} rx={170} />
      {/* legs */}
      <Tube d="M -52 -300 Q -60 -150 -64 -24" w={66} c={C.jog} />
      <Tube d="M 52 -300 Q 60 -150 64 -24" w={66} c={C.jog} />
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 74} cy={-14} rx={58} ry={28} fill="#fff" stroke={C.navy} strokeWidth={6} />
        <path d={`M ${sd * 74 - 40} -14 L ${sd * 74 + 40} -14`} stroke={C.coral} strokeWidth={8} strokeLinecap="round" /></g>)}
      <g transform={`translate(0 -300) rotate(${lean}) scale(1 ${sq}) translate(0 ${300 + br * 0.4 - bounce * 10})`}>
        {/* torso */}
        <ellipse cx={0} cy={-566} rx={84} ry={30} fill={hoodieD} stroke={C.navy} strokeWidth={6} />
        <path d="M -102 -556 Q -134 -536 -128 -456 L -120 -302 Q 0 -284 120 -302 L 128 -456 Q 134 -536 102 -556 Q 0 -582 -102 -556 Z" fill={hoodie} stroke={C.navy} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -62 -400 L 62 -400 L 74 -330 L -74 -330 Z" fill={hoodieD} stroke={C.navy} strokeWidth={5} strokeLinejoin="round" opacity={0.9} />
        <path d="M -120 -318 Q 0 -300 120 -318" stroke={C.navy} strokeWidth={5} fill="none" opacity={0.5} />
        {[-24, 24].map((dx) => <g key={dx}><path d={`M ${dx} -560 Q ${dx * 1.1} -520 ${dx * 1.15} -478`} stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={dx * 1.15} cy={-474} r={7} fill={C.navy} /></g>)}
        {/* head */}
        <g transform={`translate(0 ${-700 + br * 0.6}) rotate(${headTilt})`}><MiloHead {...p} /></g>
        {/* arms */}
        <Tube d={arm(-1, al)} w={50} c={hoodie} />
        <Tube d={arm(1, ar)} w={50} c={hoodie} />
        <circle cx={al[0]} cy={al[1]} r={30} fill={p.skin || C.skin} stroke={C.navy} strokeWidth={6} />
        {phone && <g transform={`translate(${ar[0] - 6} ${ar[1] - 40}) rotate(-8)`}>
          <rect x={-48} y={-86} width={96} height={172} rx={16} fill={C.navy} />
          <rect x={-40} y={-76} width={80} height={150} rx={10} fill="#DDF5F1" />
          {p.phoneScreen}
        </g>}
        <circle cx={ar[0]} cy={ar[1]} r={30} fill={p.skin || C.skin} stroke={C.navy} strokeWidth={6} />
        {/* extras */}
        {extras.includes('sweat') && <path d={`M 128 ${-800 + (f % 30)} q 16 26 0 36 q -16 -10 0 -36 Z`} fill="#8FD8FF" stroke={C.navy} strokeWidth={5} />}
        {extras.includes('q') && <text x={170} y={-860 + Math.sin(f / 6) * 6} fontFamily="Rubik" fontWeight={900} fontSize={120} fill={C.coral} stroke={C.navy} strokeWidth={6} paintOrder="stroke">?</text>}
        {extras.includes('ex') && <text x={160} y={-850 + Math.sin(f / 5) * 6} fontFamily="Rubik" fontWeight={900} fontSize={130} fill={C.coral} stroke={C.navy} strokeWidth={6} paintOrder="stroke">!</text>}
        {extras.includes('spark') && [[-190, -880], [190, -840], [-160, -620]].map(([sx, sy], i) => { const k = 0.6 + 0.4 * Math.sin(f / 4 + i * 2); return <path key={i} transform={`translate(${sx} ${sy}) scale(${k})`} d="M 0 -30 Q 4 -4 30 0 Q 4 4 0 30 Q -4 4 -30 0 Q -4 -4 0 -30 Z" fill={C.mustard} stroke={C.navy} strokeWidth={4} />; })}
      </g>
    </g>
  );
};

// ---------- X-RAY LENS ----------
export const Lens: React.FC<{f: number; x: number; y: number; r: number; children?: React.ReactNode; bg?: string; chip?: boolean; id: string; out?: number; ring?: number}> = ({f, x, y, r, children, bg = '#E3F7F3', chip = true, id, out = 9999, ring = 10}) => {
  if (f < 0) return null;
  const s = pop(f, 11) * (f > out ? clamp(1 - (f - out) / 7) : 1);
  if (s <= 0.001) return null;
  const sl = ((f - 4) / 20) % 1; const scanY = -r + 2 * r * eo(clamp((f - 3) / 16));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={'lc' + id}><circle r={r} /></clipPath></defs>
      <circle r={r + 26} fill={C.teal} opacity={0.18} />
      <g clipPath={`url(#lc${id})`}>
        <circle r={r} fill={bg} />
        {children}
        {f < 22 && <g><rect x={-r} y={scanY - 40} width={2 * r} height={40} fill="#B9FFF6" opacity={0.45} /><line x1={-r} x2={r} y1={scanY} y2={scanY} stroke="#fff" strokeWidth={6} /></g>}
      </g>
      <circle r={r} fill="none" stroke={C.navy} strokeWidth={ring + 8} />
      <circle r={r} fill="none" stroke={C.teal} strokeWidth={ring} />
      {chip && <g transform={`translate(0 ${-r - 4})`}>
        <rect x={-118} y={-26} width={236} height={50} rx={25} fill={C.teal} stroke={C.navy} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={30} fill="#fff" letterSpacing={2}>INSIDE VIEW</text>
      </g>}
    </g>
  );
};

// ---------- camera ----------
export const Cam: React.FC<{cx: number; cy: number; s: number; rot?: number; shake?: number; f?: number; children: React.ReactNode}> = ({cx, cy, s, rot = 0, shake = 0, f = 0, children}) => {
  const sx = shake * (rnd(f * 1.3) - 0.5) * 30, sy = shake * (rnd(f * 2.7 + 5) - 0.5) * 30;
  return <g transform={`translate(${SCX + sx} ${SCY + sy}) rotate(${rot}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

// ---------- shot wrapper (transitions + punch) ----------
export const TR = 7;
export const Shot: React.FC<{f: number; dur: number; enter: 'cut' | 'whip' | 'zoom'; exit?: 'cut' | 'whip' | 'zoom'; id: string; zx?: number; zy?: number; children: React.ReactNode}> = ({f, dur, enter, exit = 'cut', id, zx = SCX, zy = SCY, children}) => {
  let tx = 0, blur = 0, sc = 1, op = 1, ox = SCX, oy = SCY;
  const punch = 1 + 0.06 * (1 - eo(f / 9));
  sc *= punch;
  if (enter === 'whip' && f < TR) { const p = eo(f / TR); tx = (1 - p) * 1080; blur = (1 - p) * 90; }
  if (enter === 'zoom' && f < TR) { const p = eo(f / TR); sc *= 1.5 - 0.5 * p; op = p; blur = (1 - p) * 14; }
  const fe = f - dur;
  if (fe >= 0) {
    const p = eio(fe / TR);
    if (exit === 'whip') { tx = -p * 1080; blur = p * 90; }
    if (exit === 'zoom') { sc *= 1 + p * 3.5; ox = zx; oy = zy; blur = p * 10; }
  }
  return (
    <AbsoluteFill style={{opacity: op}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><filter id={'b' + id} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation={`${blur} ${enter === 'zoom' || exit === 'zoom' ? blur : 0}`} /></filter></defs>
        <g transform={`translate(${tx} 0) translate(${ox} ${oy}) scale(${sc}) translate(${-ox} ${-oy})`} filter={blur > 0.5 ? `url(#b${id})` : undefined}>
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------- vignette pulse ----------
export const Vignette: React.FC<{amt: number}> = ({amt}) => amt <= 0.01 ? null : (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at 45% 45%, rgba(255,91,74,0) 45%, rgba(255,91,74,${0.55 * amt}) 100%)`}} />
);

// ---------- TITLE ----------
let ctx: CanvasRenderingContext2D | null = null;
const measure = (t: string, size: number) => { if (typeof document === 'undefined') return t.length * size * 0.7; if (!ctx) ctx = document.createElement('canvas').getContext('2d'); ctx!.font = `900 ${size}px Rubik`; return ctx!.measureText(t).width; };
export const Title: React.FC<{f: number; lines: string[]; hl?: string; out?: number; max?: number; top?: number}> = ({f, lines, hl, out = 9999, max = 150, top = 190}) => {
  if (f < 0) return null;
  let size = max;
  for (const L of lines) { const w = measure(L, size) + (hl && L.includes(hl) ? 50 : 0); if (w > 830) size = Math.min(size, size * 830 / w); }
  const inn = pop(f, 9); const o = f > out ? clamp(1 - (f - out) / 5) : 1;
  const sc = (1.12 - 0.12 * inn) * (0.85 + 0.15 * o);
  return (
    <div style={{position: 'absolute', left: 50, width: 860, top, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${sc})`, transformOrigin: '50% 0%', opacity: Math.min(1, o * 1.2)}}>
      {lines.map((L, i) => (
        <div key={i} style={{display: 'flex', gap: size * 0.22, lineHeight: 1, marginTop: i ? size * 0.06 : 0}}>
          {L.split(' ').map((w, j) => w === hl ? (
            <span key={j} style={{fontFamily: 'Rubik', fontWeight: 900, fontSize: size, color: '#fff', background: C.coral, borderRadius: size * 0.2, padding: `${size * 0.02}px ${size * 0.14}px ${size * 0.04}px`, border: `6px solid ${C.navy}`, transform: `rotate(-2deg) scale(${1 + 0.06 * Math.sin(clamp((f - 6) / 10) * Math.PI)})`, display: 'inline-block', boxShadow: `0 8px 0 rgba(30,42,74,0.25)`}}>{w}</span>
          ) : (
            <span key={j} style={{fontFamily: 'Rubik', fontWeight: 900, fontSize: size, color: C.navy, WebkitTextStroke: `14px ${C.cream}`, paintOrder: 'stroke fill', display: 'inline-block', padding: `${size * 0.02}px 0`}}>{w}</span>
          ))}
        </div>
      ))}
    </div>
  );
};

// ---------- CAPTIONS ----------
export const chunkWords = (words: Word[], sizes?: number[]) => {
  if (sizes) { const out: {w: Word[]; s: number; e: number}[] = []; let i = 0; for (const n of sizes) { const w = words.slice(i, i + n); i += n; if (w.length) out.push({w, s: w[0][1], e: w[w.length - 1][2]}); } return out; }
  const out: {w: Word[]; s: number; e: number}[] = []; let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({w: cur, s: cur[0][1], e: cur[cur.length - 1][2]}); cur = []; };
  words.forEach((w) => {
    const chars = cur.map((x) => x[0]).join(' ').length + w[0].length;
    if (cur.length >= 3 || (cur.length >= 1 && chars > 15)) {
      const FN = ['the', 'a', 'to', 'your', 'and', 'that', 'of', 'on', 'you', 'in', 'it', 'so', 'but', 'that\'s'];
      const last = cur[cur.length - 1]; const carry = cur.length > 1 && FN.includes(last[0].toLowerCase()) && !/[.,?!]$/.test(last[0]);
      if (carry) cur.pop(); flush(); if (carry) cur.push(last);
    }
    cur.push(w);
    if (/[.,?!]$/.test(w[0])) flush();
  });
  flush();
  return out;
};
export const Captions: React.FC<{g: number; words: Word[]; sizes?: number[]; hide?: (g: number) => boolean}> = ({g, words, sizes, hide}) => {
  const t = g / FPS; const chunks = React.useMemo(() => chunkWords(words, sizes), [words, sizes]);
  if (hide && hide(g)) return null;
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) { const nx = chunks[i + 1]; const end = nx ? Math.min(nx.s, chunks[i].e + 0.6) : chunks[i].e + 0.8; if (t >= chunks[i].s - 0.05 && t < end) idx = i; }
  if (idx < 0) return null;
  const ch = chunks[idx]; const lf = (t - (ch.s - 0.05)) * FPS; const sp = pop(lf, 4);
  const size = 76;
  return (
    <div style={{position: 'absolute', left: 40, width: 880, top: 1188, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 14, transform: `translateY(${(1 - sp) * 26}px) scale(${0.9 + 0.1 * sp})`, opacity: clamp(lf / 2 + 0.3)}}>
      {ch.w.map((w, i) => {
        const act = t >= w[1] - 0.03 && (i === ch.w.length - 1 || t < ch.w[i + 1][1] - 0.03);
        const txt = w[0].replace(/[.,]$/, '').replace(/^\w/, (c) => c.toUpperCase());
        const disp = txt.toUpperCase();
        return act ? (
          <span key={i} style={{fontFamily: 'Rubik', fontWeight: 800, fontSize: size, color: '#fff', background: C.coral, borderRadius: 18, padding: '0px 16px 4px', border: `5px solid ${C.navy}`, transform: 'scale(1.08)', display: 'inline-block', lineHeight: 1.15}}>{disp}</span>
        ) : (
          <span key={i} style={{fontFamily: 'Rubik', fontWeight: 800, fontSize: size, color: C.navy, WebkitTextStroke: `12px ${C.cream}`, paintOrder: 'stroke fill', display: 'inline-block', lineHeight: 1.15, padding: '0 2px'}}>{disp}</span>
        );
      })}
    </div>
  );
};

// ---------- HTML chips ----------
export const Chip: React.FC<{f: number; x: number; y: number; children: React.ReactNode; bg?: string; out?: number}> = ({f, x, y, children, bg = '#fff', out = 9999}) => {
  if (f < 0) return null; const s = pop(f, 9) * (f > out ? clamp(1 - (f - out) / 5) : 1); if (s <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, background: bg, border: `5px solid ${C.navy}`, borderRadius: 40, padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'Rubik', fontWeight: 800, fontSize: 40, color: C.navy, boxShadow: '0 8px 0 rgba(30,42,74,0.18)', whiteSpace: 'nowrap'}}>{children}</div>;
};
export const Pill: React.FC<{c: string; children: React.ReactNode; fg?: string}> = ({c, children, fg = '#fff'}) => <span style={{background: c, color: fg, borderRadius: 24, padding: '4px 18px', border: `4px solid ${C.navy}`}}>{children}</span>;

// ---------- v2: explanatory devices ----------
import {getLength as _gl, getPointAtLength as _gp, getTangentAtLength as _gt} from '@remotion/paths';
export const DrawArrow: React.FC<{d: string; p: number; c?: string; w?: number; f?: number; dots?: boolean; dash?: boolean}> = ({d, p, c = C.navy, w = 12, f = 0, dots = true, dash = false}) => {
  if (p <= 0) return null; const L = _gl(d); const pp = clamp(p); const end = _gp(d, Math.max(1, L * pp)); const tg = _gt(d, Math.max(1, L * pp));
  const ang = Math.atan2(tg.y, tg.x) * 180 / Math.PI;
  return (<g>
    <path d={d} stroke={C.navy} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeDasharray={`${L * pp} ${L}`} opacity={dash ? 0 : 1} />
    <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dash ? `${w * 0.1} ${w * 2}` : `${L * pp} ${L}`} opacity={dash ? 1 : 1} />
    {dots && Array.from({length: 3}).map((_, i) => { const q = ((f / 22) + i / 3) % 1; if (q > pp) return null; const pt = _gp(d, q * L);
      return <circle key={i} cx={pt.x} cy={pt.y} r={w * 0.9} fill="#fff" stroke={C.navy} strokeWidth={4} opacity={Math.sin(q / pp * Math.PI)} />; })}
    <g transform={`translate(${end.x} ${end.y}) rotate(${ang})`}><path d={`M ${w * 2.4} 0 L ${-w * 0.8} ${-w * 1.9} L ${-w * 0.8} ${w * 1.9} Z`} fill={c} stroke={C.navy} strokeWidth={5} strokeLinejoin="round" /></g>
  </g>);
};
export const Badge: React.FC<{x: number; y: number; n: string; label?: string; c?: string; s?: number; f: number}> = ({x, y, n, label, c = C.navy, s = 1, f}) => {
  if (f < 0) return null; const k = pop(f, 9) * s; const size = 40; const w = label ? label.length * size * 0.66 + 110 : 84;
  return (<g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-42} y={-42} width={w} height={84} rx={42} fill="#fff" stroke={C.navy} strokeWidth={6} />
    <circle cx={0} cy={0} r={36} fill={c} stroke={C.navy} strokeWidth={5} />
    <text x={0} y={15} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={44} fill="#fff">{n}</text>
    {label && <text x={50} y={14} fontFamily="Rubik" fontWeight={900} fontSize={size} fill={C.navy}>{label}</text>}
  </g>);
};
export const stressPulse = (g: number, frames: number[]) => { let v = 0; for (const s of frames) { const d = g - s; if (d >= 0 && d < 10) v = Math.max(v, Math.pow(1 - d / 10, 2)); } return v; };
export const SpeedLines: React.FC<{p: number; dir?: number}> = ({p, dir = -1}) => p <= 0 || p >= 1 ? null : (
  <AbsoluteFill style={{pointerEvents: 'none'}}><svg width={1080} height={1920}>{Array.from({length: 14}).map((_, i) => { const y = 120 + rnd(i * 3) * 1600; const len = 300 + rnd(i) * 500; const x = (dir < 0 ? 1 - p : p) * 1600 - 300 + rnd(i * 7) * 400 * dir;
    return <rect key={i} x={x} y={y} width={len} height={8 + rnd(i * 2) * 10} rx={8} fill="#fff" opacity={0.75 * Math.sin(p * Math.PI)} />; })}</svg></AbsoluteFill>
);
