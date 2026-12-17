// Télécharge la solution d'une partie dans solutions/, pour la lire à côté de ton code.
// Usage : npm run solution 5
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { arreter, dossierSolutions, parties, telecharger } from './solutions.mjs';

const partie = Number(process.argv[2]);
if (!parties.includes(partie)) {
  arreter(`Donne le numéro d'une partie, de ${parties[0]} à ${parties.at(-1)}, par exemple : npm run solution 5`);
}

const destination = join(dossierSolutions, `partie-${partie}`);
if (existsSync(destination)) {
  console.log(`La solution est déjà dans solutions/partie-${partie}/. Supprime ce dossier pour la télécharger à nouveau.`);
} else {
  telecharger(destination, partie);
  console.log(`La solution de la partie ${partie} est dans solutions/partie-${partie}/. Ton code n'a pas changé.`);
}
// Parties 1 et 2 : ton code est dans partie-1/ ou partie-2/ ; ensuite, dans src/.
const dossier = partie <= 2 ? `partie-${partie}` : 'src';
console.log(`Pour la comparer à ton code : git diff --no-index ${dossier} solutions/partie-${partie}/${dossier}`);
