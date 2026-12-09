const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const STAGE = path.join(DIST, 'itch-demo-stage');
const ZIP_OUT = path.join(DIST, 'sunnyside-farm-itch-demo.zip');

const ASSET_REL = 'Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_ASSET_PACK_V2.1/Sunnyside_World_Assets';
const EXCLUDED_FILES = new Set([
  'Sunnyside_World_ExampleScene.png',
  'spr_tileset_sunnysideworld_forest_32px.png'
]);

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (EXCLUDED_FILES.has(entry)) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function buildDemoHtml() {
  let html = fs.readFileSync(path.join(ROOT, 'mobile.html'), 'utf8');
  // Remove PWA manifest link (not needed inside itch.io iframe)
  html = html.replace(/<link rel="manifest"[^>]*>\s*/i, '');
  // Add a clean, non-intrusive Demo banner inside body
  const demoBanner = `
  <div id="itch-demo-banner" style="position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:25;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background:rgba(46,28,16,0.88);border:1.5px solid #ffd166;color:#fff6dc;font-size:11.5px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);backdrop-filter:blur(4px);white-space:nowrap;">
    <span>🌻 DEMO NAVEGADOR • Baixe a versão Desktop (Barra de Tarefas) abaixo!</span>
    <button onclick="document.getElementById('itch-demo-banner').remove()" style="background:none;border:none;color:#ffd166;font-weight:900;cursor:pointer;font-size:13px;padding:0 2px;">✕</button>
  </div>`;
  html = html.replace('</body>', `${demoBanner}\n</body>`);
  return html;
}

function main() {
  fs.mkdirSync(DIST, { recursive: true });
  if (fs.existsSync(STAGE)) fs.rmSync(STAGE, { recursive: true, force: true });
  if (fs.existsSync(ZIP_OUT)) fs.rmSync(ZIP_OUT, { force: true });
  fs.mkdirSync(STAGE, { recursive: true });

  // 1. Root index.html (itch.io entry point)
  fs.writeFileSync(path.join(STAGE, 'index.html'), buildDemoHtml(), 'utf8');

  // 2. Core web files
  for (const rel of [
    'mobile.css',
    'build/icon.png',
    'src/mobile.js',
    'src/mobileGame.js',
    'src/game.js',
    'src/assets.js',
    'src/audio.js',
    'src/storage.js'
  ]) {
    copyRecursive(path.join(ROOT, rel), path.join(STAGE, rel));
  }

  // 3. Disable service worker registration inside the itch.io demo copy
  const mobileJsPath = path.join(STAGE, 'src/mobile.js');
  let mobileJs = fs.readFileSync(mobileJsPath, 'utf8');
  mobileJs = mobileJs.replace(/if\s*\(\s*'serviceWorker'\s+in\s+navigator\s*\)\s*\{[\s\S]*?\n\}/, '// SW disabled in itch.io iframe');
  fs.writeFileSync(mobileJsPath, mobileJs, 'utf8');

  // 4. Copy required pixel-art assets
  copyRecursive(path.join(ROOT, ASSET_REL), path.join(STAGE, ASSET_REL));

  // 5. Zip with forward slashes (itch.io Linux server compatible)
  const pyCode = `
import os, zipfile
stage = r"${STAGE.replace(/\\/g, '\\\\')}"
out = r"${ZIP_OUT.replace(/\\/g, '\\\\')}"
count = 0
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, _, files in os.walk(stage):
        for f in files:
            full = os.path.join(root, f)
            rel = os.path.relpath(full, stage).replace('\\\\', '/')
            zf.write(full, rel)
            count += 1
print(f"PACKED {count} files -> {out} ({os.path.getsize(out)/1024/1024:.2f} MB)")
`;
  const output = execFileSync('python', ['-c', pyCode], { encoding: 'utf8' });
  console.log(output.trim());

  // Cleanup stage directory
  fs.rmSync(STAGE, { recursive: true, force: true });
}

main();
