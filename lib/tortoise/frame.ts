// The Tortoise — browser frame document (build-time assembly).
//
// Imports upstream turtletoy's bundled UMD build as raw text and inlines
// it into the sandboxed frame document (frame-glue.ts). The UMD build is
// a single classic script with no imports, which is what makes this
// possible without a separate server or asset plumbing: the host page
// bundle only carries the ~9 KB frame HTML string, used as an iframe
// srcdoc per run.

import { buildFrameHtml } from './frame-glue.ts';

// @ts-expect-error -- Vite ?raw text import; resolves to the UMD asset as a string.
import turtletoyUmd from '../../node_modules/turtletoy/turtletoy.umd.cjs?raw';

export const FRAME_HTML: string = buildFrameHtml(turtletoyUmd as string);
