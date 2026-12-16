import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { collectSoftwareFinds } from '../content/collect-software-finds.mjs';

const contentDir = fileURLToPath(new URL('../content/', import.meta.url));
const require = createRequire(import.meta.url);

// The legacy records are checked-in, trusted TypeScript, as the article
// records are in generate-discovery.mjs. Compile only these two named modules,
// preserving the require hook that the calling script may already be using.
function readLegacy() {
  const original = require.extensions['.ts'];
  const archive = path.join(contentDir, 'reviews.ts');
  const scouts = path.join(contentDir, 'weekly-scouts.ts');
  require.extensions['.ts'] = (module, filename) => {
    if (filename !== archive && filename !== scouts) {
      if (original) return original(module, filename);
      throw new Error('Unexpected import from legacy Software Finds: ' + filename);
    }
    const source = fs.readFileSync(filename, 'utf8');
    module._compile(ts.transpile(source, {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    }, filename), filename);
  };
  try {
    return { legacy: require(archive).reviews, weeklyScouts: require(scouts).weeklyScouts };
  } finally {
    if (original) require.extensions['.ts'] = original;
    else delete require.extensions['.ts'];
  }
}

export function readSoftwareFindCatalogue() {
  const { legacy, weeklyScouts } = readLegacy();
  const directory = path.join(contentDir, 'software-finds');
  const files = Object.fromEntries(fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map(({ name }) => {
      try {
        return [name, JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8'))];
      } catch (cause) {
        throw new Error('Cannot read Software Find ' + name, { cause });
      }
    }));
  return {
    reviews: collectSoftwareFinds(legacy, files),
    newSlugs: new Set(Object.keys(files).map((name) => name.slice(0, -5))),
    browseOnlySlugs: new Set(weeklyScouts.map(({ slug }) => slug)),
  };
}
