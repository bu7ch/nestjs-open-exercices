// Prépare ton projet pour commencer une partie : remplace ton code par la solution de la partie d'avant.
// Usage : npm run reprendre 6
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { arreter, dossierSolutions, parties, racine, telecharger } from './solutions.mjs';

// 1. Quelle partie ?
// Les parties 1 et 2 se font à part (partie-1/, partie-2/) : la partie 3 part du projet de départ.
const premiere = 4;
const derniere = parties.at(-1);
const demandee = process.argv[2] ?? '';
const partie = /^\d+$/.test(demandee) ? Number(demandee) : NaN;
if (!(partie >= premiere && partie <= derniere)) {
  arreter(
    `Donne la partie que tu veux commencer, de ${premiere} à ${derniere}, par exemple : npm run reprendre 6`,
    `La partie ${premiere - 1} se commence avec le projet de départ : il n'y a rien à reprendre.`,
  );
}

// 2. La solution de la partie d'avant : celle de solutions/ si elle y est déjà, sinon téléchargée.
const temporaire = mkdtempSync(join(tmpdir(), 'reprendre-'));
process.on('exit', () => rmSync(temporaire, { recursive: true, force: true }));
let solution = join(dossierSolutions, `partie-${partie - 1}`);
if (!existsSync(solution)) {
  solution = temporaire;
  telecharger(solution, partie - 1);
}

// 3. Ne rien écraser qui ne soit pas dans Git. Le projet bonus (bonus-nba/) n'est jamais touché.
const elements = readdirSync(solution).filter((e) => e !== 'bonus-nba' && e !== '.DS_Store');
const aRemplacer = ['src', 'test']; // remplacés en entier ; le reste est copié fichier par fichier
const git = (...args) => spawnSync('git', args, { cwd: racine, encoding: 'utf8' });
const etat = git('status', '--porcelain', '--ignored', '--untracked-files=all', '--', ...new Set([...aRemplacer, ...elements]));
if (etat.error || etat.status !== 0) {
  arreter("Git ne répond pas dans ce dossier : impossible de savoir si ton travail est enregistré. Rien n'a été modifié.", etat.stderr ?? '');
}
const nonCommites = etat.stdout.split('\n').filter((l) => l && !l.endsWith('.DS_Store'));
if (nonCommites.length > 0) {
  arreter(
    "Du travail n'est pas encore enregistré dans Git, et serait perdu :",
    ...nonCommites.slice(0, 10).map((l) => `  ${l.slice(3)}`),
    ...(nonCommites.length > 10 ? [`  … et ${nonCommites.length - 10} autres`] : []),
    '',
    "Rien n'a été modifié. Enregistre-le, puis recommence :",
    '  git add -A',
    '  git commit -m "Mon travail"',
  );
}
const commit = git('rev-parse', '--short', 'HEAD').stdout.trim();

// 4. Copier la solution.
for (const dossier of aRemplacer) rmSync(join(racine, dossier), { recursive: true, force: true });
for (const element of elements) cpSync(join(solution, element), join(racine, element), { recursive: true });

console.log(`Ton projet contient maintenant la solution de la partie ${partie - 1} : tu peux commencer la partie ${partie}.`);
console.log(`Ton ancien code reste dans Git, dans le commit ${commit}.`);

// 5. Ce que la solution attend de ton .env (jamais modifié ici ; on n'en lit que les noms).
const variables = [
  { depuis: 4, nom: 'NOMBRE_MAX_PRODUITS', exemple: '1000' },
  { depuis: 5, nom: 'DB_HOST', exemple: 'localhost' },
  { depuis: 5, nom: 'DB_PORT', exemple: '5432' },
  { depuis: 5, nom: 'DB_USER', exemple: 'marketplace' },
  { depuis: 5, nom: 'DB_PASSWORD', exemple: 'marketplace' },
  { depuis: 5, nom: 'DB_NAME', exemple: 'marketplace' },
  { depuis: 7, nom: 'JWT_SECRET', exemple: '<au moins 32 caractères au hasard>' },
  { depuis: 7, nom: 'JWT_REFRESH_SECRET', exemple: '<32 autres caractères au hasard>' },
  { depuis: 10, nom: 'REDIS_HOST', exemple: 'localhost' },
];
const env = existsSync(join(racine, '.env')) ? readFileSync(join(racine, '.env'), 'utf8') : '';
const presentes = new Set([...env.matchAll(/^\s*(?:export\s+)?([A-Z_]+)\s*=/gm)].map((m) => m[1]));
const manquantes = variables.filter((v) => partie - 1 >= v.depuis && !presentes.has(v.nom));

console.log('\nEnsuite :');
console.log('- enregistre ce point de départ : git add -A, puis git commit -m "Départ de la partie ' + partie + '"');
if (manquantes.length > 0) {
  console.log('- ajoute à ton fichier .env (à la racine, à créer si besoin) :');
  for (const v of manquantes) console.log(`    ${v.nom}=${v.exemple}`);
}
if (partie > 5) {
  console.log('- démarre la base : docker compose up -d' + (partie > 10 ? ' db redis' : ''));
  console.log('- crée les tables : npx nest build, puis npx typeorm migration:run -d dist/data-source.js');
}
console.log(`- vérifie tes exercices : npm run test:partie-${partie}, ou un seul : npm run exo suivi de son numéro`);
