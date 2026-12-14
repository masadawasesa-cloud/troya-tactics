// TROYA TACTICS hand-in, written for this entry: ship game/ plus screenshots/,
// then let the kit library describe them in dossier.json. Node 22, stdlib only.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(dest, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(root, part), join(dest, part), { recursive: true });
}

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(dest, 'dossier.json'), buildDossier(dest, limits));
console.log('TROYA TACTICS dossier ready in', dest);
