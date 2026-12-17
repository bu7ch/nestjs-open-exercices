// Exercice 1.2
import { ajouterJoueur } from './village.mjs';

const village = { nom: 'Lune Rousse', joueurs: ['Clémence'] };
const nouveau = ajouterJoueur(village, 'Gaspard');

console.log(village.joueurs); // [ 'Clémence' ] : l'original n'a pas changé
console.log(nouveau.joueurs); // [ 'Clémence', 'Gaspard' ]
