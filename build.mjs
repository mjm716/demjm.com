/**
 * Minimal build for demjm.com
 * - Copies HTML + assets
 * - Minifies local JS (script.js) and optionally CSS with esbuild
 * - Keeps vendor min files as-is
 *
 * Usage: npm install && npm run build
 */

import * as esbuild from 'esbuild';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = __dirname;
const dist = path.join(root, 'dist');

async function build() {
  await fs.emptyDir(dist);

  // 1. HTML
  await fs.copy(path.join(root, 'index.html'), path.join(dist, 'index.html'));

  // 2. JS – minify our cleaned script, copy vendor mins
  await fs.ensureDir(path.join(dist, 'js'));

  await esbuild.build({
    entryPoints: [path.join(root, 'js/script.js')],
    outfile: path.join(dist, 'js/script.js'),
    minify: true,
    target: ['es2018'],
    logLevel: 'info',
  });

  const vendorJs = [
    'bootstrap.bundle.min.js',
    'owl.carousel.min.js',
    'jquery.pagepiling.min.js',
    'jquery.fancybox.min.js',
    'jquery.validate.min.js',
  ];
  for (const f of vendorJs) {
    const src = path.join(root, 'js', f);
    if (await fs.pathExists(src)) {
      await fs.copy(src, path.join(dist, 'js', f));
    }
  }

  // 3. CSS – copy (style2.css could be minified later if needed)
  // Expect css/ to be present when run from full repo context
  const cssSrc = path.join(root, 'css');
  if (await fs.pathExists(cssSrc)) {
    await fs.copy(cssSrc, path.join(dist, 'css'));
  } else {
    console.warn('css/ not found in optimized folder – copy from repo when deploying');
  }

  // 4. Optional: copy CNAME for GitHub Pages
  const cname = path.join(root, 'CNAME');
  if (await fs.pathExists(cname)) {
    await fs.copy(cname, path.join(dist, 'CNAME'));
  }

  console.log('\nBuild complete → dist/');
  console.log('Remember to also copy img/, fonts/, and other assets into dist/ for a full deploy.');
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
