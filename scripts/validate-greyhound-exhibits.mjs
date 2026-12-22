import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const EXHIBITS_DIR = path.resolve('public/greyhound/exhibits');
const SAFE_REL_RE = /^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*$/;
const SHA256_RE = /^sha256:[0-9a-f]{64}$/;

function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return {
    bytes: buf.byteLength,
    sha256: `sha256:${crypto.createHash('sha256').update(buf).digest('hex')}`,
  };
}

function assertSafeRel(p, label) {
  if (typeof p !== 'string' || p.includes('..') || !SAFE_REL_RE.test(p)) {
    throw new Error(`Unsafe relative path for ${label}: ${String(p)}`);
  }
}

if (!fs.existsSync(EXHIBITS_DIR)) {
  console.log('No Greyhound exhibits directory found; nothing to validate.');
  process.exit(0);
}

let count = 0;
for (const entry of fs.readdirSync(EXHIBITS_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(EXHIBITS_DIR, entry.name);
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.exhibit.json')) continue;
    const descPath = path.join(dir, file);
    const desc = JSON.parse(fs.readFileSync(descPath, 'utf8'));
    if (desc.schema !== 'greyhound.exhibit.v1') {
      throw new Error(`${descPath}: invalid schema '${desc.schema}'`);
    }
    assertSafeRel(desc.poster?.path, `${file}:poster.path`);
    assertSafeRel(desc.cartridge?.path, `${file}:cartridge.path`);
    if (!SHA256_RE.test(desc.cartridge?.rawSha256) || !SHA256_RE.test(desc.cartridge?.canonicalDigest)) {
      throw new Error(`${file}: invalid cartridge hash format`);
    }
    const cartFile = path.join(dir, desc.cartridge.path);
    const cartStat = sha256File(cartFile);
    if (cartStat.sha256 !== desc.cartridge.rawSha256 || cartStat.bytes !== desc.cartridge.bytes) {
      throw new Error(`${file}: cartridge pin mismatch on ${desc.cartridge.path}`);
    }
    if (cartStat.bytes > 262_144) {
      throw new Error(`${file}: cartridge exceeds 262,144 B`);
    }
    if ((desc.presentation?.width ?? 0) * (desc.presentation?.height ?? 0) > 2_000_000) {
      throw new Error(`${file}: presentation exceeds 2M pixels`);
    }
    let totalMediaBytes = 0;
    for (const m of desc.preparedMedia ?? []) {
      assertSafeRel(m.path, `${file}:preparedMedia.${m.id}`);
      if (!SHA256_RE.test(m.sha256)) throw new Error(`${file}: invalid media hash on ${m.id}`);
      const mStat = sha256File(path.join(dir, m.path));
      if (mStat.sha256 !== m.sha256 || mStat.bytes !== m.bytes) {
        throw new Error(`${file}: media pin mismatch on ${m.path}`);
      }
      totalMediaBytes += mStat.bytes;
      if (totalMediaBytes > 8 * 1024 * 1024) {
        throw new Error(`${file}: total preparedMedia exceeds 8 MiB`);
      }
      if (m.kind === 'audio' && (m.durationSec > 30 || m.channels > 2 || m.sampleRate > 48_000 || m.decodedBytes > 16 * 1024 * 1024)) {
        throw new Error(`${file}: audio entry '${m.id}' exceeds bounds`);
      }
    }
    count += 1;
    console.log(`Validated ${path.relative(process.cwd(), descPath)} (cartridge ${cartStat.bytes} B, media ${totalMediaBytes} B)`);
  }
}
console.log(`Greyhound exhibit validation passed (${count} exhibit(s)).`);
