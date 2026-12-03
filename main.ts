import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
