import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';
import path from 'path';
const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'Episode'});

for (const f of frames) await renderStill({serveUrl, composition: comp, frame: f, output: `out/f${String(f).padStart(4,'0')}.png`, scale: 0.333});
console.log('done');
