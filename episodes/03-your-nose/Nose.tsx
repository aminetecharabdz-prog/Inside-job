import React from 'react';
import {AbsoluteFill, useCurrentFrame, Audio, staticFile} from 'remotion';
import {C, Milo, MiloHead, Skull, Title, Captions, Chip, Pill, DotGrid, Particles, ARMS, kf, kfp, eo, eio, pop, clamp, speakingAt, loadFonts, Word, rnd, DrawArrow, stressPulse, SCX, SCY, Vignette} from './kit';
import W from './words.json';
import WO from './wordsOld.json';
const words = W as Word[];
loadFonts();
const WOLD = WO as Word[];
const ANCH: [number, number][] = (() => { const a: [number, number][] = (W as Word[]).map((w, i) => [w[1] * 30, WOLD[i][1] * 30]); const ne = (W as Word[])[W.length - 1][2] * 30; a.push([ne, 889]); a.push([Math.round(ne) + 41, 930]); return a; })();
export const DUR = Math.round(ANCH[ANCH.length - 1][0]);
const warp = (G: number) => { for (let i = 0; i < ANCH.length - 1; i++) { const [a, oa] = ANCH[i], [b, ob] = ANCH[i + 1]; if (G <= b) return b === a ? oa : oa + (ob - oa) * clamp((G - a) / (b - a)); } return 930; };
const CH = [3, 2, 2, 2, 3, 3, 3, 4, 2, 2, 3, 2, 2, 3, 3, 2, 2, 3, 3, 2, 3, 3, 3, 2, 2, 3, 3, 3, 2, 3, 2, 2, 3, 2, 2, 3, 3, 2, 2, 3];
const STR = [15, 70, 106, 121, 164, 218, 256, 284, 356, 379, 445, 483, 500, 542, 599, 622, 665, 730, 790, 804, 874, 882];
const MX = 480, MY = 1900, HX = 480, HY = 1200; // head centre
const PX = 480, PY = 420; // the view (what Milo sees)

// ---------- camera ----------
type K = [number, number, number, number];
const HOOK: [number, number, number] = [480, 1176, 2.3];
const POV: [number, number, number] = [480, 430, 1.15];
const WIDE: [number, number, number] = [480, 760, 0.55];
const k = (f: number, v: [number, number, number], ds = 0): K => [f, v[0], v[1], v[2] + ds];
const CAM: K[] = [
  [0, 480, 1176, 2.65], k(8, HOOK), k(48, HOOK, 0.06),
  [60, 560, 1170, 1.8], [92, 560, 1168, 1.86],
  [106, 480, 1185, 2.0], [119, 480, 1185, 2.06],
  k(131, POV), k(146, POV, 0.04),
  k(162, WIDE), k(198, WIDE, 0.02),
  k(211, POV), k(240, POV, 0.04),
  [254, 420, 1200, 1.75], [318, 420, 1200, 1.8],
  k(333, WIDE), k(364, WIDE, 0.02),
  k(377, POV), k(425, POV, 0.05),
  [436, 480, 1180, 2.4], [474, 480, 1180, 2.5],
  k(488, POV), k(585, POV, 0.05),
  k(599, WIDE), k(645, WIDE, 0.03),
  k(657, POV), k(690, POV, 0.05),
  k(705, POV, -0.03), k(768, POV, 0.0),
  [782, 560, 1180, 1.75], [834, 560, 1180, 1.8],
  [849, 480, 1176, 2.2], k(905, HOOK), k(930, HOOK),
];
const cam = (g: number): number[] => {
  if (g <= CAM[0][0]) return CAM[0].slice(1);
  for (let i = 0; i < CAM.length - 1; i++) { const [a, ...va] = CAM[i]; const [b, ...vb] = CAM[i + 1];
    if (g <= b) { const t = eio((g - a) / (b - a)); return va.map((v, j) => v + (vb[j] - v) * t); } }
  return CAM[CAM.length - 1].slice(1);
};
const toScreen = (g: number, x: number, y: number) => { const [cx, cy, s] = cam(g); return [SCX + (x - cx) * s, SCY + (y - cy) * s]; };

// ---------- tags ----------
const TAGS: [number, number, string, string][] = [
  [57, 95, 'BRAIN HIDES IT', C.teal], [100, 146, 'CLOSE ONE EYE', C.mustard], [150, 198, 'ALWAYS IN VIEW', C.navy], [203, 240, 'SO WHY?', C.coral],
  [246, 318, 'NEVER CHANGES', C.navy], [325, 364, 'TAGGED: USELESS', C.coral], [369, 425, 'ERASED', C.teal], [432, 474, 'THE CRAZY PART', C.coral],
  [480, 526, 'NOT THE REAL WORLD', C.coral], [531, 585, 'YOUR BRAIN BUILDS IT', C.teal], [591, 646, 'BRAIN = EDITOR', C.teal], [651, 690, "CAN'T UNSEE IT", C.coral],
  [697, 768, 'HIDDEN AGAIN', C.teal], [774, 834, 'SEND IT', C.coral],
];
const Tag: React.FC<{g: number}> = ({g}) => {
  const t = TAGS.find(([a, b]) => g >= a && g < b); if (!t) return null;
  const [a, b, txt, c] = t; const s = pop(g - a, 8) * (g > b - 5 ? clamp((b - g) / 5) : 1);
  const fs = txt.length > 16 ? 56 * 16 / txt.length : 56;
  return <div style={{position: 'absolute', left: SCX, top: 330, transform: `translate(-50%,-50%) scale(${s})`, background: c, color: c === C.mustard ? C.navy : '#fff', border: `6px solid ${C.navy}`, borderRadius: 22, padding: '10px 30px 12px', fontFamily: 'Rubik', fontWeight: 900, fontSize: fs, whiteSpace: 'nowrap', boxShadow: '0 8px 0 rgba(30,42,74,0.2)', letterSpacing: 1}}>{txt}</div>;
};

// ---------- callout ----------
const Callout: React.FC<{g: number; a: number; b: number; tx: number; ty: number; x: number; y: number; r?: number; bg?: string; children: React.ReactNode; id: string}> = ({g, a, b, tx, ty, x, y, r = 125, bg = '#E8F8F5', children, id}) => {
  if (g < a || g >= b) return null; const f = g - a; const out = g > b - 6 ? clamp((b - g) / 6) : 1; const s = pop(f - 3, 10) * out;
  const [sx, sy] = toScreen(g, tx, ty); const lp = clamp(f / 6) * out;
  const ang = Math.atan2(sy - y, sx - x); const ex = x + Math.cos(ang) * r * s, ey = y + Math.sin(ang) * r * s;
  return (<g>
    <line x1={sx} y1={sy} x2={sx + (ex - sx) * lp} y2={sy + (ey - sy) * lp} stroke={C.navy} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
    <circle cx={sx} cy={sy} r={16 * lp} fill="none" stroke={C.teal} strokeWidth={6} /><circle cx={sx} cy={sy} r={6 * lp} fill={C.navy} />
    {s > 0.01 && <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={'co' + id}><circle r={r} /></clipPath></defs>
      <circle r={r + 14} fill={C.navy} opacity={0.12} />
      <g clipPath={`url(#co${id})`}><circle r={r} fill={bg} />{children}
        {f < 20 && <line x1={-r} x2={r} y1={-r + 2 * r * eo((f - 3) / 14)} y2={-r + 2 * r * eo((f - 3) / 14)} stroke="#fff" strokeWidth={6} />}</g>
      <circle r={r} fill="none" stroke={C.navy} strokeWidth={16} /><circle r={r} fill="none" stroke={C.teal} strokeWidth={9} />
    </g>}
  </g>);
};

// ---------- the view: a simple sunny scene (local box -380..380 x -210..210) ----------
const Scene: React.FC<{g: number}> = ({g}) => (
  <g>
    <rect x={-400} y={-230} width={800} height={460} fill="#CFEFFA" />
    <circle cx={230} cy={-110} r={44} fill={C.mustard} stroke={C.navy} strokeWidth={5} />
    {[[-220, -120, 1], [40, -150, 0.8], [300, -40, 0.7]].map(([x, y, s], i) => { const xx = ((x + g * 0.6 * (i + 1) * 0.5 + 500) % 900) - 450;
      return <g key={i} transform={`translate(${xx} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={70} ry={30} fill="#fff" /><circle cx={-25} cy={-18} r={30} fill="#fff" /><circle cx={20} cy={-22} r={26} fill="#fff" /></g>; })}
    <path d="M -400 60 Q -200 -40 0 50 Q 200 -30 400 40 L 400 240 L -400 240 Z" fill="#8BC9A0" stroke={C.navy} strokeWidth={5} />
    <path d="M -400 130 Q -100 70 120 140 Q 280 90 400 120 L 400 240 L -400 240 Z" fill="#6FB58A" />
    <path d="M -30 240 Q 0 140 30 70 L 46 70 Q 40 150 90 240 Z" fill="#F3DDB4" />
    <g transform="translate(-210 40)"><rect x={-10} y={-10} width={20} height={70} fill="#7A5A3A" stroke={C.navy} strokeWidth={4} /><circle cx={0} cy={-40} r={50} fill="#4FA77A" stroke={C.navy} strokeWidth={5} /></g>
    <g transform="translate(210 50)"><rect x={-50} y={-40} width={100} height={70} fill="#fff" stroke={C.navy} strokeWidth={5} /><path d="M -62 -40 L 0 -90 L 62 -40 Z" fill={C.coral} stroke={C.navy} strokeWidth={5} strokeLinejoin="round" /><rect x={-12} y={-5} width={24} height={35} fill={C.navy} /></g>
  </g>
);
const NOSE = 'M -165 240 C -120 160 -60 40 0 18 C 60 40 120 160 165 240 Z';
const ViewNose: React.FC<{op: number; dx?: number; mark?: number; hot?: number; g: number}> = ({op, dx = 0, mark = 0, hot = 0, g}) => (
  <g transform={`translate(${dx + hot * Math.sin(g * 1.9) * 4} 0)`}>
    {op > 0.01 && <path d={NOSE} fill="#E9AE86" opacity={op} filter="url(#nblur)" />}
    {mark > 0.01 && <path d={NOSE} fill="none" stroke={hot > 0 ? C.coral : C.navy} strokeWidth={hot > 0 ? 9 : 6} strokeDasharray={hot > 0 ? undefined : '6 16'} strokeLinecap="round" opacity={mark} />}
  </g>
);
const Stamp: React.FC<{s: number; rot?: number}> = ({s, rot = -10}) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <rect x={-150} y={-44} width={300} height={88} rx={18} fill="#fff" stroke={C.coral} strokeWidth={10} />
    <text y={18} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={54} fill={C.coral} letterSpacing={3}>USELESS</text>
  </g>
);
const FIELD = (<><ellipse cx={-120} cy={0} rx={260} ry={210} /><ellipse cx={120} cy={0} rx={260} ry={210} /></>);
const View: React.FC<{g: number; s: number; nose: number; one: number; mark: number; hot: number; erase: number; stamp: number}> = ({g, s, nose, one, mark, hot, erase, stamp}) => {
  if (s <= 0.01) return null;
  const ex = -230 + 460 * erase;
  return (
    <g transform={`translate(${PX} ${PY}) scale(${s})`}>
      <defs><clipPath id="pv">{FIELD}</clipPath><clipPath id="er"><rect x={erase > 0 ? ex : -500} y={-300} width={1000} height={600} /></clipPath>
        <filter id="nblur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={9} /></filter></defs>
      <g transform="translate(10 14)" opacity={0.12}><g fill={C.navy}>{FIELD}</g></g>
      <g fill="none" stroke={C.navy} strokeWidth={18}>{FIELD}</g>
      <g clipPath="url(#pv)">
        <Scene g={g} />
        <g clipPath={erase > 0 && erase < 1 ? 'url(#er)' : undefined} opacity={erase >= 1 ? 0 : 1}>
          <ViewNose g={g} op={nose} mark={mark} hot={hot} />
          {stamp > 0 && <g transform="translate(0 150)"><Stamp s={stamp} /></g>}
        </g>
        <ViewNose g={g} op={one} dx={150} />
        {erase > 0 && erase < 1 && <g transform={`translate(${ex} 150) rotate(-14)`}>
          <rect x={-46} y={-80} width={92} height={160} rx={16} fill="#F6A5B5" stroke={C.navy} strokeWidth={6} />
          <rect x={-46} y={10} width={92} height={70} rx={10} fill={C.teal} stroke={C.navy} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={-60 - i * 26 - rnd(i + g) * 10} cy={70 + rnd(i * 3 + g) * 30} r={7} fill="#F6A5B5" stroke={C.navy} strokeWidth={3} />)}
        </g>}
      </g>
      <g transform="translate(0 -222)"><rect x={-150} y={-30} width={300} height={60} rx={30} fill="#fff" stroke={C.navy} strokeWidth={6} />
        <text y={12} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={34} fill={C.navy} letterSpacing={2}>WHAT YOU SEE</text></g>
    </g>
  );
};

// ---------- comparison panels (eyes get vs you see) ----------
const Panels: React.FC<{g: number}> = ({g}) => {
  if (g < 478 || g >= 588) return null;
  const inn = pop(g - 480, 10) * (g > 580 ? clamp((588 - g) / 8) : 1); const build = clamp((g - 533) / 32);
  const panel = (x: number, kind: 'raw' | 'model', lab: string, d: number) => {
    const s = pop(g - 480 - d, 10) * (g > 580 ? clamp((588 - g) / 8) : 1); if (s <= 0.01) return null;
    return (<g transform={`translate(${x} ${PY}) scale(${s})`}>
      <defs><clipPath id={'pc' + kind}><rect x={-175} y={-185} width={350} height={370} rx={34} /></clipPath>
        {kind === 'model' && <clipPath id="tiles">{Array.from({length: 30}).map((_, i) => { const cx = -175 + (i % 5) * 70 + 35, cy = -185 + Math.floor(i / 5) * 62 + 31; const t = clamp((build - rnd(i + 3) * 0.7) / 0.3);
          return <rect key={i} x={cx - 36 * t} y={cy - 32 * t} width={72 * t} height={64 * t} />; })}</clipPath>}
        <filter id="rawblur"><feGaussianBlur stdDeviation={5} /></filter></defs>
      <rect x={-165} y={-171} width={350} height={370} rx={34} fill={C.navy} opacity={0.12} />
      <g clipPath={`url(#pc${kind})`}>
        <rect x={-180} y={-190} width={360} height={380} fill={C.cream} />
        {kind === 'raw' && <g><g filter="url(#rawblur)" transform="scale(0.9)"><Scene g={g} /></g>
          <rect x={-180} y={-190} width={360} height={380} fill={C.navy} opacity={0.18} />
          <g transform="translate(0 -40) scale(1.1)"><path d={NOSE} fill="#E9AE86" opacity={0.95} filter="url(#nblur)" /></g></g>}
        {kind === 'model' && <g>
          <text y={50} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={170} fill={C.navy} opacity={0.25 * (1 - build)}>?</text>
          <g clipPath="url(#tiles)"><g transform="scale(0.9)"><Scene g={g} /></g>
            {build < 1 && Array.from({length: 6}).map((_, i) => <line key={i} x1={-175 + i * 70} x2={-175 + i * 70} y1={-185} y2={185} stroke="#fff" strokeWidth={4} opacity={1 - build} />)}</g></g>}
      </g>
      <rect x={-175} y={-185} width={350} height={370} rx={34} fill="none" stroke={kind === 'model' ? C.teal : C.navy} strokeWidth={10} />
      <g transform="translate(0 232)"><rect x={-130} y={-32} width={260} height={64} rx={32} fill={kind === 'model' ? C.teal : '#fff'} stroke={C.navy} strokeWidth={6} />
        <text y={13} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={36} fill={kind === 'model' ? '#fff' : C.navy}>{lab}</text></g>
    </g>);
  };
  return (<g opacity={inn > 0 ? 1 : 0}>
    {panel(PX - 190, 'raw', 'EYES GET', 0)}
    {panel(PX + 190, 'model', 'YOU SEE', 6)}
    {g >= 533 && <g transform={`translate(${PX} ${PY - 10}) scale(${pop(g - 533, 9) * (g > 580 ? clamp((588 - g) / 8) : 1)})`}>
      <circle r={44} fill="#fff" stroke={C.navy} strokeWidth={6} />
      <path d="M -26 -14 L 18 -14 M 4 -28 L 20 -14 L 4 0" stroke={C.teal} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(4 14)" />
    </g>}
  </g>);
};

// ---------- ghost head: brain + eyes + optic nerves (head-local coords) ----------
const Brain: React.FC<{lit?: number; s?: number}> = ({lit = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    {lit > 0 && <ellipse rx={104} ry={70} fill={C.teal} opacity={0.3 * lit} />}
    <path d="M -86 6 C -96 -40 -60 -62 -30 -58 C -10 -74 20 -72 34 -60 C 70 -66 96 -36 86 4 C 92 30 60 50 30 44 C 10 56 -16 56 -34 44 C -66 52 -94 34 -86 6 Z" fill="#F9D3D6" stroke={C.navy} strokeWidth={5} strokeLinejoin="round" />
    {[[-50, -30], [-10, -40], [30, -30], [-40, 10], [10, 6], [50, 10]].map(([x, y], i) => <path key={i} d={`M ${x - 16} ${y} q 10 -14 18 0 q 8 14 18 0`} stroke="#E08A98" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <line x1={0} y1={-58} x2={0} y2={44} stroke="#E08A98" strokeWidth={5} />
  </g>
);
const Ghost: React.FC<{a: number; g: number; lit: number; nerve: number}> = ({a, g, lit, nerve}) => a <= 0.01 ? null : (
  <g opacity={a}>
    <ellipse cx={0} cy={0} rx={124} ry={126} fill="#DFF7F3" opacity={0.85} />
    <g transform="translate(0 -10) scale(1.06)" opacity={0.6}><Skull /></g>
    <g transform="translate(0 -66)"><Brain lit={lit} s={0.95} /></g>
    {[-44, 44].map((x) => <g key={x}><path d={`M ${x} -4 Q ${x * 0.6} -30 ${x * 0.25} -50`} stroke={C.teal} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={`${70 * nerve} 80`} />
      <circle cx={x} cy={-4} r={26} fill="#fff" stroke={C.teal} strokeWidth={6} /><circle cx={x} cy={-4} r={11} fill={C.iris} /></g>)}
    {nerve > 0 && [0, 1].map((i) => { const p = ((g / 16) + i / 2) % 1; return [-44, 44].map((x) => <circle key={x + '' + i} cx={x + (x * 0.25 - x) * p} cy={-4 - 46 * p} r={7} fill={C.teal} stroke="#fff" strokeWidth={3} opacity={Math.sin(p * Math.PI) * nerve} />); })}
  </g>
);

export const Nose: React.FC = () => {
  const G = useCurrentFrame(); const g = warp(G);
  const [cx, cy, s0] = cam(g); const [pcx, pcy, ps] = cam(g - 1);
  const s = s0 * (1 + 0.035 * stressPulse(g, STR));
  const speed = Math.abs(s0 - ps) * 220 + Math.hypot(cx - pcx, cy - pcy) * s0 * 0.5; const blur = Math.min(9, speed * 0.4);
  const talk = speakingAt(words, G);
  const br = Math.sin(g / 18) * 4;
  // ---- view state ----
  const viewS = g >= 478 && g < 588 ? clamp(1 - (g - 478) / 6) + clamp((g - 582) / 6) : 1;
  let nose = 0, one = 0, mark = 0, hot = 0, erase = 0, stamp = 0;
  if (g >= 121 && g < 148) one = 0.95 * eo((g - 121) / 5);
  if (g >= 148 && g < 201) { nose = 0.75 * eo((g - 150) / 8); mark = (0.7 + 0.3 * Math.sin(g / 4)) * eo((g - 150) / 8); }
  if (g >= 201 && g < 244) { const t = clamp((g - 212) / 20); nose = 0.75 * (1 - t); mark = 0.9 * (1 - t); }
  if (g >= 323 && g < 430) { nose = 0.45; mark = 0.6; }
  if (g >= 340 && g < 430) stamp = g < 356 ? 0 : 0.9 * pop(g - 356, 8);
  if (g >= 380 && g < 430) erase = clamp((g - 382) / 30);
  if (g >= 649 && g < 695) { nose = 0.85 * eo((g - 655) / 6); mark = eo((g - 655) / 6); hot = 1; }
  if (g >= 695 && g < 772) { const t = clamp((g - 712) / 46); nose = 0.85 * (1 - t); mark = 1 - t; }
  const ghost = Math.max(clamp((g - 58) / 8) * clamp((96 - g) / 6), clamp((g - 325) / 8) * clamp((367 - g) / 6), clamp((g - 591) / 8) * clamp((648 - g) / 6));
  const lit = g >= 330 && g < 367 ? 1 : g >= 612 && g < 648 ? 1 : 0;
  const nerve = g >= 593 && g < 648 ? clamp((g - 593) / 10) : g >= 62 && g < 96 ? 1 : 0;
  // ---- Milo acting ----
  let eyes: any = 'normal', mouth: any = 'smile', brow = 0, look: [number, number] = [0, 0], tilt = 0, arms: any = ARMS.idle, extras: any[] = [], wink = false, phone = false;
  if (g < 55) { eyes = 'wide'; brow = 1; look = [0, 0.9]; tilt = kf(g, [[0, -4], [12, 2], [40, -2]]); }
  else if (g < 98) { eyes = 'side'; brow = -0.4; look = [-0.6, 0]; tilt = 3; }
  else if (g < 148) { if (g >= 104) { wink = true; arms = {l: kfp(g, [[104, [-150, -330]], [111, [-50, -700]]]), r: ARMS.idle.r}; } if (g >= 121) { mouth = 'o'; brow = 1; eyes = 'wide'; } }
  else if (g < 201) { look = [0, 0.8]; brow = 0.4; }
  else if (g < 244) { mouth = 'frown'; brow = 0.9; extras = ['q']; arms = ARMS.shrug; }
  else if (g < 323) { look = [0, 1]; brow = -0.3; mouth = g > 280 ? 'frown' : 'smile'; }
  else if (g < 367) { eyes = 'squint'; brow = -0.5; }
  else if (g < 430) { mouth = 'grin'; brow = 0.5; }
  else if (g < 478) { eyes = 'wide'; brow = 1.2; mouth = 'o'; tilt = kf(g, [[430, 5], [440, -3], [474, 0]]); }
  else if (g < 649) { brow = 0.3; }
  else if (g < 695) { eyes = 'squint'; mouth = 'grit'; brow = -0.7; look = [0, 1]; extras = ['sweat']; }
  else if (g < 772) { eyes = 'closed'; mouth = 'smile'; brow = 0.3; }
  else if (g < 839) { mouth = 'grin'; eyes = 'side'; brow = 0.8; phone = true; arms = {l: [-150, -330], r: [150, -620]}; }
  else { mouth = 'grin'; brow = kf(g, [[839, 0.3], [849, 1]]); eyes = g > 895 ? 'wide' : 'normal'; look = g > 895 ? [0, 0.9] : [0, 0]; arms = g < 895 ? {l: [-150, -330], r: [230, -600]} : ARMS.idle; }
  const split = g < 55 ? 0.55 + 0.45 * eo(g / 6) : g >= 895 ? kf(g, [[895, 0.55], [901, 1]]) : 0;
  const ring = g < 50 || g >= 895;
  const vig = Math.max(clamp(1 - Math.abs(g - 446) / 8), clamp(1 - Math.abs(g - 660) / 8) * 0.5, clamp(1 - g / 6) * 0.3);
  const eyeLines = clamp((0.9 - s0) / 0.25);
  // stamp flight (world): brain -> nose in the view
  const fly = g >= 340 && g < 356 ? eio((g - 340) / 16) : -1;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><filter id="cb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={blur} /></filter></defs>
        <g filter={blur > 0.6 ? 'url(#cb)' : undefined}>
          <g transform={`translate(${SCX} ${SCY}) scale(${s}) translate(${-cx} ${-cy})`}>
            <DotGrid x={-1600} y={-1400} w={4400} h={4600} id="bgN" />
            <Particles f={g} n={22} x0={-200} x1={1200} y0={0} y1={1600} c={C.teal} o={0.2} seed={5} />
            {eyeLines > 0 && [[-44, PX - 360], [-44, PX + 150], [44, PX - 150], [44, PX + 360]].map(([ex, tx], i) =>
              <line key={i} x1={HX + ex} y1={HY - 4} x2={tx} y2={PY + 170} stroke={C.teal} strokeWidth={10} strokeDasharray="2 26" strokeLinecap="round" opacity={0.8 * eyeLines} />)}
            <View g={g} s={viewS} nose={nose} one={one} mark={mark} hot={hot} erase={erase} stamp={stamp} />
            <Panels g={g} />
            <g opacity={1 - 0.62 * ghost}>
              <Milo x={MX} y={MY} f={g} g={g} id="milo" talking={talk && !['grit', 'o'].includes(mouth)} mouth={mouth} eyes={eyes} brow={brow} look={look} headTilt={tilt} arms={arms} extras={extras}
                wink={wink} phone={phone} phoneScreen={<path d="M -24 2 L 24 -20 L 8 24 L 0 8 Z" fill={C.teal} stroke={C.navy} strokeWidth={4} strokeLinejoin="round" />} xray={split} bounce={stressPulse(g, STR)} />
            </g>
            <g transform={`translate(${HX} ${HY + br})`}><Ghost a={ghost} g={g} lit={lit} nerve={nerve} /></g>
            {ring && <g transform={`translate(${HX} ${HY + 26 + br})`}>
              <circle r={44 + 4 * Math.sin(g / 3)} fill="none" stroke={C.coral} strokeWidth={9} />
              <circle r={60 + ((g * 2) % 30)} fill="none" stroke={C.coral} strokeWidth={5} opacity={1 - ((g * 2) % 30) / 30} /></g>}
            {/* brain -> view arrow (edits) */}
            {g >= 612 && g < 648 && <DrawArrow d={`M ${HX} ${HY - 150} C ${HX + 70} ${HY - 300} ${PX + 80} ${PY + 420} ${PX} ${PY + 240}`} p={clamp((g - 614) / 16)} c={C.teal} w={26} f={g} />}
            {fly >= 0 && <g transform={`translate(${HX + (PX - HX) * fly} ${HY - 70 + (PY + 150 - (HY - 70)) * fly - Math.sin(fly * Math.PI) * 120}) rotate(${-10 + (1 - fly) * 30})`}><Stamp s={2.2 - 1.2 * fly} rot={0} /></g>}
          </g>
          {/* callouts */}
          <Callout g={g} id="c1" a={62} b={95} tx={HX} ty={HY - 66} x={800} y={600} bg="#E3F7F3">
            <g transform="scale(0.5)"><Scene g={g} /><path d={NOSE} fill="#E9AE86" opacity={1 - clamp((g - 70) / 16)} filter="url(#nblur)" />
              <path d={NOSE} fill="none" stroke={C.navy} strokeWidth={8} strokeDasharray="6 18" strokeLinecap="round" /></g>
          </Callout>
          <Callout g={g} id="c2" a={250} b={318} tx={HX} ty={HY + 26} x={190} y={620} bg="#FFF1E6">
            <g transform="translate(0 -30)"><path d="M -30 -60 C -36 -10 -60 10 -56 30 C -54 50 -20 54 0 46 C 20 54 54 50 56 30 C 60 10 36 -10 30 -60 Z" fill={C.skin} stroke={C.navy} strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={-20} cy={36} rx={10} ry={6} fill={C.navy} /><ellipse cx={20} cy={36} rx={10} ry={6} fill={C.navy} /></g>
            <rect x={-92} y={44} width={184} height={50} rx={14} fill="#fff" stroke={C.navy} strokeWidth={5} />
            <line x1={-78} y1={69} x2={78 * (2 * clamp((g - 256) / 30) - 1)} y2={69} stroke={C.teal} strokeWidth={7} strokeLinecap="round" />
          </Callout>
          <Callout g={g} id="c3" a={592} b={646} tx={HX - 44} ty={HY - 4} x={190} y={990} r={115}>
            <g transform="translate(0 -14)"><circle r={52} fill="#fff" stroke={C.navy} strokeWidth={6} /><circle r={26} fill={C.iris} /><circle r={12} fill={C.navy} /><circle cx={8} cy={-8} r={6} fill="#fff" />
              <circle cx={50} cy={-46} r={14} fill={C.coral} opacity={0.5 + 0.5 * Math.sin(g / 3)} stroke={C.navy} strokeWidth={4} /></g>
            <text y={84} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={36} fill={C.navy}>FILM</text>
          </Callout>
          <Callout g={g} id="c4" a={613} b={646} tx={HX + 20} ty={HY - 80} x={770} y={990} r={115}>
            <g transform="translate(0 -20)"><Brain lit={1} s={0.62} /></g>
            <g transform={`translate(42 -40) rotate(${-20 + Math.sin(g / 2) * 14})`}><circle cx={-12} cy={18} r={12} fill="none" stroke={C.navy} strokeWidth={6} /><circle cx={12} cy={18} r={12} fill="none" stroke={C.navy} strokeWidth={6} />
              <path d="M -6 8 L 14 -36 M 6 8 L -14 -36" stroke={C.navy} strokeWidth={7} strokeLinecap="round" /></g>
            <text y={84} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={36} fill={C.navy}>EDIT</text>
          </Callout>
          {/* friend gets the video */}
          {g >= 778 && g < 839 && (() => { const f = g - 778; const fly2 = clamp((f - 8) / 20); const [px, py] = toScreen(g, MX + 150, MY - 650); const bx = px + (780 - px) * eo(fly2), by = py + (600 - py) * eo(fly2) - Math.sin(fly2 * Math.PI) * 160;
            const sc = pop(f, 9) * (g > 832 ? clamp((839 - g) / 7) : 1);
            return <g>
              <g transform={`translate(780 600) scale(${sc * 0.9})`}><circle r={92} fill="#fff" stroke={C.navy} strokeWidth={6} />
                <g transform="translate(0 14) scale(0.42)"><MiloHead f={g} g={g} id="fr" hairType="bun" skin="#C68A5E" hairC="#2B1B12" eyes={g >= 804 ? 'squint' : 'normal'} mouth={g >= 804 ? 'grit' : 'smile'} brow={g >= 804 ? -0.7 : 0.3} look={[0, 1]} /></g>
                {g >= 806 && <g transform="translate(0 -20)"><circle r={18 * pop(g - 806, 6)} fill="none" stroke={C.coral} strokeWidth={6} /></g>}</g>
              {f >= 8 && fly2 < 1 && <g transform={`translate(${bx} ${by}) scale(${pop(f - 8, 6) * 1.4}) rotate(-15)`}><path d="M -24 2 L 24 -20 L 8 24 L 0 8 Z" fill="#fff" stroke={C.navy} strokeWidth={4} strokeLinejoin="round" /></g>}
            </g>; })()}
        </g>
      </svg>
      <Vignette amt={vig} />
      <Tag g={g} />
      {g < 52 && <Title f={g} lines={['YOU CAN SEE', 'YOUR NOSE']} hl="NOSE" out={47} />}
      {g >= 900 && <Title f={g - 900 + 9} lines={['YOU CAN SEE', 'YOUR NOSE']} hl="NOSE" />}
      {g >= 382 && g < 426 && <Chip f={g - 382} x={480} y={1150} out={38}>Did you know this? <Pill c={C.teal}>YES</Pill><Pill c={C.coral}>NO</Pill></Chip>}
      {g >= 716 && g < 768 && <Chip f={g - 716} x={480} y={1150} out={46}>AUTO-HIDE <svg width={84} height={46} viewBox="0 0 84 46"><rect x={3} y={3} width={78} height={40} rx={20} fill={C.teal} stroke={C.navy} strokeWidth={4} /><circle cx={60} cy={23} r={14} fill="#fff" stroke={C.navy} strokeWidth={4} /></svg> ON</Chip>}
      {false && <Chip f={g - 168} x={480} y={1150} out={24} bg="#fff"><svg width={44} height={44} viewBox="-22 -22 44 44"><circle r={19} fill="#fff" stroke={C.navy} strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-13} stroke={C.navy} strokeWidth={4} strokeLinecap="round" transform={`rotate(${g * 12})`} /></svg>EVERY SECOND</Chip>}
      {g >= 540 && g < 585 && <div style={{position: 'absolute', left: 50, top: 455, transform: `scale(${pop(g - 540, 9) * (g > 579 ? clamp((585 - g) / 6) : 1)})`}}>
        <svg width={110} height={120} viewBox="-60 -65 120 130"><circle r={56} fill={C.mustard} stroke={C.navy} strokeWidth={6} /><path d="M -22 -32 L 22 -32 L 22 34 L 0 18 L -22 34 Z" fill="#fff" stroke={C.navy} strokeWidth={5} strokeLinejoin="round" /></svg></div>}
      {g >= 812 && g < 839 && <Chip f={g - 812} x={330} y={1150} bg={C.coral}><svg width={44} height={40} viewBox="-22 -20 44 40"><path d="M -18 2 L 18 -16 L 6 18 L 0 6 Z" fill="#fff" stroke={C.navy} strokeWidth={4} strokeLinejoin="round" /></svg><span style={{color: '#fff'}}>SEND</span></Chip>}
      {g >= 842 && g < 880 && <Chip f={g - 842} x={480} y={330} out={34}>See it now? <Pill c={C.teal}>YES</Pill><Pill c={C.coral}>NO</Pill></Chip>}
      {g >= 880 && g < 900 && <Chip f={g - 880} x={480} y={330} bg={C.mustard} out={16}><svg width={44} height={40} viewBox="-22 -20 44 40"><path d="M -18 2 L 18 -16 L 6 18 L 0 6 Z" fill="#fff" stroke={C.navy} strokeWidth={4} strokeLinejoin="round" /></svg>Follow for more INSIDE JOBS</Chip>}
      <Captions g={G} words={words} sizes={CH} />
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};
