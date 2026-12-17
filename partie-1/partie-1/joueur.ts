// Exercice 1.13 : le décorateur de la leçon
function Journal() {
	return function (classe: any) {
		console.log(`Classe chargée : ${classe.name}`);
	};
}

// Exercice 1.14
function Horodate() {
	return function (classe: any) {
		console.log(`Déclarée à ${new Date().toLocaleTimeString()}`);
	};
}

// Exercice 1.12
export interface JoueurDonnees {
	pseudo: string;
	role: string | null;
}

@Horodate()
@Journal()
export class Joueur implements JoueurDonnees {
	constructor(
		public pseudo: string,
		public role: string | null,
	) {}

	estVivant(): boolean {
		return true;
	}
}
