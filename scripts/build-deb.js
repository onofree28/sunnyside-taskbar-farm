const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const UNPACKED_DIR = path.join(ROOT, 'dist', 'linux-unpacked');
const ICON_PATH = path.join(ROOT, 'build', 'icon.png');
const OUT_DEB = path.join(ROOT, 'dist', `sunnyside-taskbar-farm_${pkg.version}_amd64.deb`);

if (!fs.existsSync(UNPACKED_DIR)) {
  console.error('Erro: dist/linux-unpacked nao encontrado. Rode build:linux-portable antes.');
  process.exit(1);
}

// --- Minimal POSIX USTAR tar builder ---
function makeTarHeader(name, size, mode, typeflag = '0', mtime = Math.floor(Date.now() / 1000)) {
  const buf = Buffer.alloc(512, 0);

  let prefix = '';
  let fileName = name;
  if (Buffer.byteLength(fileName) > 100) {
    const idx = fileName.lastIndexOf('/');
    if (idx > 0) {
      prefix = fileName.slice(0, idx);
      fileName = fileName.slice(idx + 1);
    }
  }

  buf.write(fileName.slice(0, 100), 0, 100, 'utf8');
  buf.write(mode.toString(8).padStart(7, '0') + '\0', 100, 8, 'ascii');
  buf.write('0000000\0', 108, 8, 'ascii'); // uid 0
  buf.write('0000000\0', 116, 8, 'ascii'); // gid 0
  buf.write(size.toString(8).padStart(11, '0') + '\0', 124, 12, 'ascii');
  buf.write(mtime.toString(8).padStart(11, '0') + '\0', 136, 12, 'ascii');
  buf.fill(0x20, 148, 156); // checksum placeholder
  buf.write(typeflag, 156, 1, 'ascii');
  buf.write('ustar\0', 257, 6, 'ascii');
  buf.write('00', 263, 2, 'ascii');
  buf.write('root', 265, 32, 'ascii');
  buf.write('root', 297, 32, 'ascii');
  if (prefix) {
    buf.write(prefix.slice(0, 155), 345, 155, 'utf8');
  }

  let checksum = 0;
  for (let i = 0; i < 512; i++) checksum += buf[i];
  buf.write(checksum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii');
  return buf;
}

class TarBuilder {
  constructor() {
    this.chunks = [];
    this.dirs = new Set();
  }

  addDir(tarPath) {
    const clean = tarPath.replace(/\/+$/, '') + '/';
    if (this.dirs.has(clean)) return;
    this.dirs.add(clean);
    this.chunks.push(makeTarHeader(clean, 0, 0o755, '5'));
  }

  ensureParentDirs(tarPath) {
    const parts = tarPath.split('/');
    let cur = '';
    for (let i = 0; i < parts.length - 1; i++) {
      if (!parts[i]) continue;
      cur = cur ? `${cur}/${parts[i]}` : parts[i];
      if (cur !== '.') this.addDir(cur);
    }
  }

  addFileBuffer(tarPath, buffer, mode = 0o644) {
    this.ensureParentDirs(tarPath);
    this.chunks.push(makeTarHeader(tarPath, buffer.length, mode, '0'));
    this.chunks.push(buffer);
    const pad = (512 - (buffer.length % 512)) % 512;
    if (pad > 0) this.chunks.push(Buffer.alloc(pad, 0));
  }

  finishGzip() {
    this.chunks.push(Buffer.alloc(1024, 0)); // EOF 2 zero blocks
    const tarBuf = Buffer.concat(this.chunks);
    return zlib.gzipSync(tarBuf, { level: 6 });
  }
}

// --- Minimal Debian ar archive builder ---
function makeArEntry(name, dataBuf) {
  const header = Buffer.alloc(60, 0x20);
  const mtime = Math.floor(Date.now() / 1000).toString();
  header.write(name.padEnd(16, ' ').slice(0, 16), 0, 16, 'ascii');
  header.write(mtime.padEnd(12, ' ').slice(0, 12), 16, 12, 'ascii');
  header.write('0'.padEnd(6, ' '), 28, 6, 'ascii');
  header.write('0'.padEnd(6, ' '), 34, 6, 'ascii');
  header.write('100644'.padEnd(8, ' '), 40, 8, 'ascii');
  header.write(String(dataBuf.length).padEnd(10, ' ').slice(0, 10), 48, 10, 'ascii');
  header.write('`\n', 58, 2, 'ascii');

  const pad = dataBuf.length % 2 === 1 ? Buffer.from('\n') : Buffer.alloc(0);
  return Buffer.concat([header, dataBuf, pad]);
}

function walkDir(dir, baseDir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full, baseDir, list);
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      list.push({ full, rel });
    }
  }
  return list;
}

console.log('Empacotando arquivos do Linux para .deb...');
const files = walkDir(UNPACKED_DIR, UNPACKED_DIR);

const dataTar = new TarBuilder();
let installedBytes = 0;

for (const f of files) {
  const buf = fs.readFileSync(f.full);
  installedBytes += buf.length;
  const isExecutable =
    f.rel === 'sunnyside-taskbar-farm' ||
    f.rel === 'chrome-sandbox' ||
    f.rel === 'chrome_crashpad_handler' ||
    f.rel.endsWith('.so') ||
    f.rel.includes('.so.');
  dataTar.addFileBuffer(
    `./opt/sunnyside-taskbar-farm/${f.rel}`,
    buf,
    isExecutable ? 0o755 : 0o644
  );
}

// Icon
if (fs.existsSync(ICON_PATH)) {
  const iconBuf = fs.readFileSync(ICON_PATH);
  installedBytes += iconBuf.length;
  dataTar.addFileBuffer(
    './usr/share/icons/hicolor/256x256/apps/sunnyside-taskbar-farm.png',
    iconBuf,
    0o644
  );
}

// Desktop launcher entry
const desktopEntry = [
  '[Desktop Entry]',
  'Name=Sunnyside Taskbar Farm',
  'Comment=Cozy Idle Desktop Farm Companion',
  'Exec="/opt/sunnyside-taskbar-farm/sunnyside-taskbar-farm" --no-sandbox %U',
  'Icon=sunnyside-taskbar-farm',
  'Terminal=false',
  'Type=Application',
  'Categories=Game;',
  'StartupWMClass=sunnyside-taskbar-farm',
  ''
].join('\n');
dataTar.addFileBuffer(
  './usr/share/applications/sunnyside-taskbar-farm.desktop',
  Buffer.from(desktopEntry, 'utf8'),
  0o644
);

const dataTarGz = dataTar.finishGzip();

// Control archive
const installedKb = Math.ceil(installedBytes / 1024);
const controlText = [
  'Package: sunnyside-taskbar-farm',
  `Version: ${pkg.version}`,
  'Section: games',
  'Priority: optional',
  'Architecture: amd64',
  `Installed-Size: ${installedKb}`,
  'Maintainer: Sunnyside Farm <farm@sunnyside.local>',
  'Depends: libgtk-3-0, libnotify4, libnss3, libxss1, libxtst6, xdg-utils, libatspi2.0-0, libuuid1',
  'Description: Cozy Idle Desktop Farm Companion',
  ' A cozy pixel-art idle farm companion that runs transparently on your desktop.',
  ''
].join('\n');

const controlTar = new TarBuilder();
controlTar.addFileBuffer('./control', Buffer.from(controlText, 'utf8'), 0o644);
const controlTarGz = controlTar.finishGzip();

const debianBinary = Buffer.from('2.0\n', 'ascii');
const debBuffer = Buffer.concat([
  Buffer.from('!<arch>\n', 'ascii'),
  makeArEntry('debian-binary', debianBinary),
  makeArEntry('control.tar.gz', controlTarGz),
  makeArEntry('data.tar.gz', dataTarGz)
]);

fs.writeFileSync(OUT_DEB, debBuffer);
console.log(`Gerado com sucesso: ${OUT_DEB} (${(debBuffer.length / 1024 / 1024).toFixed(2)} MB)`);
