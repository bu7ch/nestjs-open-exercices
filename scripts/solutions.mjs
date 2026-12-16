// Les solutions ne sont pas dans cette branche : elles sont dans la branche `solutions` du dépôt du cours.
// Ce module les télécharge, sans rien changer à ta branche ni à tes fichiers.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const racine = fileURLToPath(new URL('..', import.meta.url));
/** Les solutions déjà sur ta machine (ignorées par Git) : `npm run solution 5` les y range. */
export const dossierSolutions = join(racine, 'solutions');

// L'adresse du dépôt du cours, pas celle de ton fork : un fork ne copie que la branche `main`.
const DEPOT = process.env.SOLUTIONS_DEPOT ?? 'https://github.com/bu7ch/nestjs-open-exercices.git';
const BRANCHE = 'refs/heads/solutions';

export function arreter(...lignes) {
  console.error(lignes.join('\n'));
  process.exit(1);
}

/** Les parties qui ont des tests, donc une solution. */
export const parties = readdirSync(join(racine, 'exercices'))
  .filter((d) => /^partie-\d+$/.test(d))
  .map((d) => Number(d.slice(7)))
  .sort((a, b) => a - b);

/** Copie dans `destination` la solution d'une partie, ou toutes les solutions si `partie` est absente. */
export function telecharger(destination, partie) {
  const temporaire = mkdtempSync(join(tmpdir(), 'solutions-'));
  // Un index à part : celui de ton dépôt (ce que prépare `git add`) n'est jamais touché.
  const env = { ...process.env, GIT_INDEX_FILE: join(temporaire, 'index'), GIT_TERMINAL_PROMPT: '0' };
  const git = (...args) => spawnSync('git', args, { cwd: racine, encoding: 'utf8', env });
  const erreur = (() => {
    const telechargement = git('fetch', '--quiet', '--no-tags', DEPOT, BRANCHE);
    if (telechargement.error || telechargement.status !== 0) return telechargement;
    const lecture = git('read-tree', partie ? `FETCH_HEAD:partie-${partie}` : 'FETCH_HEAD');
    if (lecture.status !== 0) return lecture;
    mkdirSync(destination, { recursive: true });
    const copie = git('checkout-index', '--all', '--force', `--prefix=${destination}${sep}`);
    return copie.status === 0 ? null : copie;
  })();
  rmSync(temporaire, { recursive: true, force: true });
  if (erreur) {
    arreter(
      'Impossible de télécharger les solutions depuis le dépôt du cours. Vérifie ta connexion, puis recommence.',
      (erreur.stderr || erreur.error?.message || '').trim(),
    );
  }
}
