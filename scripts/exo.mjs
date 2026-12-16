// Lance les tests d'un seul exercice.
// Usage : npm run exo 5.7
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('..', import.meta.url));
const vitest = join(racine, 'node_modules', 'vitest', 'vitest.mjs');

const numero = process.argv[2] ?? '';
const [, partie] = /^(\d+)\.\d+$/.exec(numero) ?? [];
if (!partie) {
  console.error("Donne le numéro d'un exercice, par exemple : npm run exo 5.7");
  process.exit(1);
}
const dossier = `exercices/partie-${partie}`;
if (!existsSync(join(racine, dossier))) {
  console.error(`La partie ${partie} n'a pas de tests dans ce dépôt.`);
  process.exit(1);
}
if (!existsSync(vitest)) {
  console.error('Les dépendances ne sont pas installées : lance `npm install`.');
  process.exit(1);
}

const motif = new RegExp(`(?<![\\d.])${partie}\\.\\d+(?![\\d.]*\\d)`, 'g');
const commencePar = new RegExp(`^${partie}\\.\\d+[^·]*·`);

/** Les numéros en tête du titre le plus précis : « 7.8, 7.10 · les jetons refusés ». */
const numerosEnTete = (titres) => titres.findLast((t) => commencePar.test(t))?.split('·')[0].match(motif) ?? [];

/** Les numéros des exercices que vérifie un test, d'après ses titres (du groupe au test). */
function numerosDe(titres) {
  const enTete = numerosEnTete(titres);
  if (enTete.length > 0) return enTete;
  // Sinon, le titre le plus précis qui en cite un : « GET /api/categories (3.8) », « … (exercice 9.12) ».
  return titres.findLast((t) => t.match(motif))?.match(motif) ?? [];
}

// 1. Demander à Vitest la liste des tests de la partie.
const temporaire = mkdtempSync(join(tmpdir(), 'exo-'));
const fichierListe = join(temporaire, 'tests.json');
const liste = spawnSync(process.execPath, [vitest, 'list', dossier + '/', `--json=${fichierListe}`], { cwd: racine, encoding: 'utf8' });
const tests = liste.status === 0 && existsSync(fichierListe) ? JSON.parse(readFileSync(fichierListe, 'utf8')) : null;
rmSync(temporaire, { recursive: true, force: true });
if (!tests) {
  console.error(liste.stdout + liste.stderr);
  console.error('Les tests ne peuvent pas être chargés : corrige d\'abord l\'erreur ci-dessus, souvent une faute dans src/.');
  process.exit(1);
}

// 2. Garder ceux de l'exercice.
const rang = (n) => Number(n.split('.')[1]);
const avecNumeros = tests.map((t) => {
  const titres = t.name.split(' > ');
  return { ...t, numeros: numerosDe(titres), numerosDuGroupe: numerosEnTete(titres.slice(0, -1)) };
});
// Un groupe « 5.15 et 5.16 · … » se déroule dans l'ordre : le 5.16 a besoin des étapes du 5.15, pas l'inverse.
const estEtapePrecedente = (t) =>
  t.numeros.length > 0 && t.numerosDuGroupe.includes(numero) && t.numeros.every((n) => t.numerosDuGroupe.includes(n) && rang(n) < rang(numero));
const choisis = avecNumeros.filter((t) => t.numeros.includes(numero) || estEtapePrecedente(t));
if (choisis.length === 0) {
  const couverts = [...new Set(avecNumeros.flatMap((t) => t.numeros))].sort((a, b) => rang(a) - rang(b));
  console.error(`Aucun test ne vérifie l'exercice ${numero} : vérifie-le toi-même avec la consigne du cours.`);
  console.error(`Exercices testés de la partie ${partie} : ${couverts.join(', ')}.`);
  process.exit(1);
}

// 3. Les lancer, et eux seuls. Vitest compare le motif au nom complet, titres séparés par une espace.
const echapper = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const noms = [...new Set(choisis.map((t) => echapper(t.name.replaceAll(' > ', ' '))))];
const fichiers = [...new Set(choisis.map((t) => t.file))];
const resultat = spawnSync(process.execPath, [vitest, 'run', ...fichiers, '-t', `^(?:${noms.join('|')})$`], { cwd: racine, stdio: 'inherit' });
process.exit(resultat.status ?? 1);
