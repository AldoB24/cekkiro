import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const id = process.env.COMP || 'TikTok';
const secs = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id});
for (const s of secs) {
  const frame = Math.round(s * 30);
  await renderStill({composition, serveUrl, frame, output: `out/stills/t${String(s).replace('.', '_')}.png`, scale: 0.4});
  console.log('ok', s);
}
