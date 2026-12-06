import React from 'react';
import {C, Particles, DotGrid, rnd, Tube, Skull, SoundArcs, clamp, eo} from './kit';

// BEDROOM at night: window w/ moon (left), lamp (right, light source), couch mid, plant foreground
export const Bedroom: React.FC<{f: number; fg?: boolean}> = ({f, fg = true}) => (
  <g>
    <rect x={-600} y={-400} width={2400} height={1900} fill="#E7C29C" />
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={-600 + i * 92} y={-400} width={36} height={1900} fill="#DDB48C" opacity={0.45} />)}
    {/* window */}
    <g>
      <rect x={70} y={330} width={330} height={430} rx={14} fill="#FBEAD3" stroke={C.navy} strokeWidth={7} />
      <rect x={92} y={352} width={286} height={386} rx={6} fill="#33406E" />
      <circle cx={300} cy={440} r={46} fill="#FFF1C9" /><circle cx={318} cy={428} r={40} fill="#33406E" />
      {[[140, 420], [200, 520], [330, 610], [150, 650], [250, 400]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 2) * 2} fill="#FFF1C9" opacity={0.6 + 0.4 * Math.sin(f / 10 + i)} />)}
      <line x1={235} y1={352} x2={235} y2={738} stroke="#FBEAD3" strokeWidth={10} /><line x1={92} y1={545} x2={378} y2={545} stroke="#FBEAD3" strokeWidth={10} />
      <path d="M 40 310 Q 90 520 60 790 L 130 790 Q 120 520 110 310 Z" fill="#C9655C" stroke={C.navy} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 430 310 Q 380 520 410 790 L 340 790 Q 350 520 360 310 Z" fill="#C9655C" stroke={C.navy} strokeWidth={6} strokeLinejoin="round" />
      <rect x={20} y={296} width={440} height={22} rx={11} fill={C.navy} />
    </g>
    {/* poster + shelf */}
    <g transform="translate(640 380) rotate(3)"><rect x={0} y={0} width={190} height={250} rx={10} fill="#FBEAD3" stroke={C.navy} strokeWidth={6} />
      <circle cx={95} cy={105} r={55} fill={C.teal} opacity={0.85} /><path d="M 60 105 L 85 130 L 130 80" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /><rect x={40} y={190} width={110} height={18} rx={9} fill={C.coral} /></g>
    {/* lamp light source */}
    <circle cx={960} cy={760} r={420} fill="#FFE6A8" opacity={0.35} />
    <circle cx={960} cy={760} r={230} fill="#FFF0C2" opacity={0.4} />
    <g><rect x={950} y={780} width={18} height={560} fill={C.navy} /><ellipse cx={959} cy={1340} rx={70} ry={18} fill={C.navy} />
      <path d="M 880 780 L 1040 780 L 1005 660 L 915 660 Z" fill="#FFD36B" stroke={C.navy} strokeWidth={7} strokeLinejoin="round" /></g>
    {/* couch */}
    <g>
      <rect x={-200} y={1010} width={1480} height={230} rx={60} fill="#8C5E7A" stroke={C.navy} strokeWidth={7} />
      <rect x={-200} y={1160} width={1480} height={200} rx={40} fill="#A06D8C" stroke={C.navy} strokeWidth={7} />
      <rect x={60} y={1060} width={160} height={110} rx={30} fill={C.teal} stroke={C.navy} strokeWidth={6} transform="rotate(-8 140 1115)" />
    </g>
    {/* floor */}
    <rect x={-600} y={1350} width={2400} height={900} fill="#B97B5A" />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-600} x2={1800} y1={1400 + i * 70} y2={1400 + i * 70} stroke="#A56A4B" strokeWidth={5} />)}
    <ellipse cx={500} cy={1520} rx={520} ry={90} fill="#D98C6E" stroke={C.navy} strokeWidth={6} />
    <Particles f={f} n={26} x0={600} x1={1150} y0={400} y1={1300} c="#FFF6D8" o={0.7} />
  </g>
);
export const BedroomFG: React.FC<{f: number}> = ({f}) => (
  <g transform={`translate(${-30 + Math.sin(f / 40) * 4} 1240)`} opacity={0.95}>
    {[-40, -10, 25].map((a, i) => <path key={i} transform={`rotate(${a + Math.sin(f / 30 + i) * 2})`} d="M 0 0 Q 60 -170 10 -330 Q -60 -170 0 0 Z" fill="#2F7A5F" stroke={C.navy} strokeWidth={6} />)}
  </g>
);

// CAFE daytime: big window (light source), pendant lamps, counter
export const Cafe: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-600} y={-400} width={2400} height={1500} fill="#A9D8CC" />
    <rect x={-600} y={1000} width={2400} height={400} fill="#E0A47E" />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-600 + (i % 15) * 160 + (Math.floor(i / 15) % 2) * 80} y={1010 + Math.floor(i / 15) * 60} width={150} height={50} rx={6} fill="#D49470" />)}
    <rect x={-60} y={300} width={760} height={560} rx={16} fill="#FBEAD3" stroke={C.navy} strokeWidth={7} />
    <rect x={-40} y={320} width={720} height={520} rx={8} fill="#CFEFFA" />
    <circle cx={560} cy={430} r={70} fill="#FFF1B0" opacity={0.9} />
    <path d="M -40 700 Q 100 610 240 690 Q 400 600 680 680 L 680 840 L -40 840 Z" fill="#8BC9A0" />
    {[[60, 760], [180, 700], [420, 720], [580, 760]].map(([x, y], i) => <g key={i}><rect x={x - 6} y={y} width={12} height={80} fill="#7A5A3A" /><circle cx={x} cy={y - 10} r={40} fill="#4FA77A" stroke={C.navy} strokeWidth={5} /></g>)}
    <line x1={320} y1={320} x2={320} y2={840} stroke="#FBEAD3" strokeWidth={12} />
    {[820, 1010].map((x, i) => <g key={i} transform={`rotate(${Math.sin(f / 25 + i) * 2} ${x} 0)`}><line x1={x} y1={-400} x2={x} y2={470} stroke={C.navy} strokeWidth={5} />
      <circle cx={x} cy={520} r={150} fill="#FFF0C2" opacity={0.35} />
      <path d={`M ${x - 60} 520 Q ${x} 430 ${x + 60} 520 Z`} fill={C.coral} stroke={C.navy} strokeWidth={6} /><circle cx={x} cy={528} r={14} fill="#FFF6D8" /></g>)}
    <rect x={720} y={760} width={600} height={40} fill="#7A5A3A" stroke={C.navy} strokeWidth={6} />
    <g transform="translate(860 640)"><rect x={0} y={0} width={130} height={120} rx={12} fill="#C9D2E3" stroke={C.navy} strokeWidth={6} /><rect x={30} y={70} width={70} height={50} fill={C.navy} /></g>
    <rect x={-600} y={1350} width={2400} height={900} fill="#8E6A55" />
    <ellipse cx={480} cy={1530} rx={700} ry={100} fill="#7C5B48" />
    <Particles f={f} n={18} x0={-40} x1={700} y0={320} y1={1300} c="#FFFFFF" o={0.55} seed={4} />
  </g>
);

// INSIDE WORLD: side-view head cross-section (facing left) — world coords ~ 280..880 x 440..1180
export const INSIDE_PATH = 'M 590 1075 C 600 1000 590 960 600 920 C 610 880 650 860 690 840 C 720 822 735 800 738 772';
export const InsideHead: React.FC<{f: number; vib?: number; pulses?: number; air?: number; cochlea?: number}> = ({f, vib = 0, pulses = 0, air = 0, cochlea = 0}) => {
  const sh = vib * Math.sin(f * 2.1) * 3;
  return (
    <g>
      <DotGrid id="dgi" />
      <Particles f={f} n={16} c={C.teal} o={0.25} seed={9} />
      <g transform={`translate(${sh} 0)`}>
        <path d="M 700 470 C 560 420 380 480 350 640 C 340 700 330 730 300 780 C 290 800 310 810 330 812 C 325 840 330 860 340 880 C 330 900 340 920 360 925 C 365 960 380 990 430 995 C 470 1000 505 1010 510 1060 L 515 1240 L 780 1240 C 778 1100 790 1020 800 980 C 870 900 885 780 865 680 C 845 560 790 500 700 470 Z" fill="#F7B9A8" stroke={C.navy} strokeWidth={8} strokeLinejoin="round" />
        {/* brain */}
        <path d="M 410 640 C 420 540 540 500 650 515 C 760 530 820 600 815 690 C 810 750 760 780 690 770 C 600 760 520 740 450 720 C 420 705 405 680 410 640 Z" fill="#F9D3D6" stroke={C.navy} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${470 + i * 80} ${580 + (i % 2) * 20} q 30 30 0 60 q -25 25 10 50`} stroke="#E8A5AD" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {/* skull band */}
        <Tube d="M 395 690 C 380 560 520 470 680 495 C 800 515 850 620 838 735 C 832 790 810 830 785 860" w={30} c={vib > 0 ? '#FFF8EA' : '#F5ECD6'} o={10} />
        <Tube d="M 380 860 C 395 950 470 965 560 935 C 620 912 660 890 712 872" w={28} c="#F5ECD6" o={10} />
        {vib > 0 && <path d="M 395 690 C 380 560 520 470 680 495 C 800 515 850 620 838 735 C 832 790 810 830 785 860" stroke={C.teal} strokeWidth={10} fill="none" opacity={vib * (0.5 + 0.5 * Math.sin(f * 0.9))} strokeLinecap="round" />}
        {/* teeth/mouth */}
        <path d="M 330 870 Q 360 880 380 872" stroke={C.navy} strokeWidth={6} fill="none" />
        {/* eye */}
        <ellipse cx={385} cy={700} rx={22} ry={24} fill="#fff" stroke={C.navy} strokeWidth={5} /><circle cx={378} cy={702} r={10} fill={C.navy} />
        {/* throat + vocal cords */}
        <rect x={560} y={1000} width={70} height={240} rx={30} fill="#F29C8C" stroke={C.navy} strokeWidth={5} />
        <g transform="translate(595 1080)">
          <path d={`M -26 -14 Q ${-6 - Math.abs(Math.sin(f * 1.6)) * 6} 0 -26 14`} stroke={C.coral} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={`M 26 -14 Q ${6 + Math.abs(Math.sin(f * 1.6)) * 6} 0 26 14`} stroke={C.coral} strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {/* ear + cochlea */}
        <path d="M 820 700 C 900 680 920 800 870 850 C 850 870 830 860 830 840" fill="#F7B9A8" stroke={C.navy} strokeWidth={7} />
        <path d="M 800 772 L 760 772" stroke={C.navy} strokeWidth={14} strokeLinecap="round" />
        <g transform="translate(738 772)">
          <circle r={44} fill={C.teal} opacity={0.15 + 0.5 * cochlea * (0.6 + 0.4 * Math.sin(f / 3))} />
          <path d="M 0 0 m -4 0 a 4 4 0 1 1 8 0 a 10 10 0 1 1 -18 0 a 18 18 0 1 1 32 0 a 26 26 0 1 1 -48 2" stroke={cochlea > 0 ? C.teal : '#7FCFC4'} strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* pulses along bone path */}
        {pulses > 0 && <PathPulses f={f} amt={pulses} />}
      </g>
      {air > 0 && <g opacity={air}><path d="M 300 860 C 180 900 160 1180 480 1210 C 760 1230 980 1100 930 860 C 910 800 880 780 860 776" stroke={C.navy} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" fill="none" opacity={0.5} /></g>}
    </g>
  );
};
import {getLength, getPointAtLength} from '@remotion/paths';
const PL = getLength(INSIDE_PATH);
export const PathPulses: React.FC<{f: number; amt: number}> = ({f, amt}) => (
  <g>
    <path d={INSIDE_PATH} stroke={C.teal} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.25 * amt} strokeDasharray={`${PL * amt} ${PL}`} />
    {Array.from({length: 4}).map((_, i) => { const p = ((f / 26) + i / 4) % 1; if (p > amt) return null; const pt = getPointAtLength(INSIDE_PATH, p * PL);
      return <g key={i}><circle cx={pt.x} cy={pt.y} r={26} fill={C.teal} opacity={0.25} /><circle cx={pt.x} cy={pt.y} r={13} fill={C.teal} stroke="#fff" strokeWidth={4} /></g>; })}
  </g>
);

// big friendly microphone character
export const MicGuy: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 8) * 3})`}>
    <ellipse cx={0} cy={-250} rx={90} ry={22} fill="none" stroke={C.mustard} strokeWidth={14} />
    <ellipse cx={0} cy={-250} rx={90} ry={22} fill="none" stroke={C.navy} strokeWidth={4} opacity={0.6} />
    <rect x={-20} y={60} width={40} height={140} fill={C.navy} /><rect x={-90} y={190} width={180} height={30} rx={15} fill={C.navy} />
    <path d="M -110 -20 Q -110 90 0 90 Q 110 90 110 -20" stroke={C.navy} strokeWidth={14} fill="none" />
    <rect x={-90} y={-200} width={180} height={260} rx={90} fill="#C9D2E3" stroke={C.navy} strokeWidth={8} />
    {Array.from({length: 5}).map((_, i) => <line key={i} x1={-80} x2={80} y1={-150 + i * 34} y2={-150 + i * 34} stroke="#9AA6C0" strokeWidth={5} />)}
    <rect x={-70} y={-60} width={140} height={90} rx={30} fill="#EEF1F7" stroke={C.navy} strokeWidth={5} />
    <circle cx={-28} cy={-22} r={10} fill={C.navy} /><circle cx={28} cy={-22} r={10} fill={C.navy} />
    <path d="M -22 4 Q 0 22 22 4" stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={-48} cy={2} rx={12} ry={7} fill={C.coral} opacity={0.4} /><ellipse cx={48} cy={2} rx={12} ry={7} fill={C.coral} opacity={0.4} />
  </g>
);

// phone (big, screen-space)
export const BigPhone: React.FC<{x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={44} fill={C.navy} opacity={0.15} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill={C.navy} />
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={30} fill="#F4FBFA" />
    <rect x={-40} y={-h / 2 + 26} width={80} height={16} rx={8} fill={C.navy} />
    {children}
  </g>
);
export const Wave: React.FC<{f: number; x: number; y: number; w: number; amp: number; freq: number; c?: string; sw?: number; speed?: number}> = ({f, x, y, w, amp, freq, c = C.navy, sw = 8, speed = 0.25}) => {
  let d = ''; for (let i = 0; i <= 80; i++) { const xx = -w / 2 + (w * i) / 80; const env = Math.sin((i / 80) * Math.PI); const yy = Math.sin(i / 80 * Math.PI * 2 * freq + f * speed) * amp * env; d += (i ? ' L ' : 'M ') + xx.toFixed(1) + ' ' + yy.toFixed(1); }
  return <path transform={`translate(${x} ${y})`} d={d} stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
};
export const Bars: React.FC<{f: number; x: number; y: number; n?: number; w?: number; h?: number; c?: string; grow?: number}> = ({f, x, y, n = 14, w = 200, h = 60, c = C.navy, grow = 1}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: n}).map((_, i) => { const hh = (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + f / 4))) * h * (i / n < grow ? 1 : 0.12); return <rect key={i} x={-w / 2 + (i * w) / n} y={-hh / 2} width={(w / n) * 0.6} height={hh} rx={4} fill={c} />; })}</g>
);
