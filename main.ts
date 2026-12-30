// Hammer & House hand-in program.
// Copies the static game and its screenshots into the output folder,
// then asks the vendored make.fun library to summarise them as a dossier.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(output, { recursive: true });
cpSync(join(root, 'game'), join(output, 'game'), { recursive: true });

const shotsFrom = join(root, 'screenshots');
const shotsTo = join(output, 'screenshots');
mkdirSync(shotsTo, { recursive: true });
if (existsSync(shotsFrom)) {
  cpSync(shotsFrom, shotsTo, { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(output, caps);
writeFileSync(join(output, 'dossier.json'), dossier);
console.log('Hammer & House dossier written to ' + join(output, 'dossier.json'));
