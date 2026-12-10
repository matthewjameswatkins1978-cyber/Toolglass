// Resolve hook for offline Marginalia scripts: the magazine's content
// modules use extensionless imports (bundler style), which plain Node
// cannot resolve. This hook retries failed relative imports with .ts.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export async function resolve(specifier, context, next) {
  try {
    return await next(specifier, context);
  } catch (e) {
    if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL) {
      for (const ext of ['.ts', '.tsx']) {
        const candidate = new URL(specifier + ext, context.parentURL);
        if (existsSync(fileURLToPath(candidate))) {
          return next(candidate.href, context);
        }
      }
    }
    throw e;
  }
}
