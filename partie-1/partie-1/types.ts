// Exercice 1.8
type Role = 'villageois' | 'loup-garou' | 'voyante' | 'sorcière';

interface Joueur {
	pseudo: string;
	role: Role;
	votes?: number;
}

export interface Village {
	nom: string;
	joueurs: Joueur[];
}

export function compterLoups(village: Village): number {
	return village.joueurs.filter((joueur) => joueur.role === 'loup-garou').length;
}

// Exercice 1.9
export function ajouterVote(votes: number): number {
	return votes + 1;
}

// Exercice 1.10
export type Phase = 'jour' | 'nuit';

export function phaseSuivante(phase: Phase): Phase {
	return phase === 'jour' ? 'nuit' : 'jour';
}

// Exercice 1.11
export function presenterVillage(nom: string, tour?: number): string {
	return tour === undefined ? nom : `${nom}, tour ${tour}`;
}
