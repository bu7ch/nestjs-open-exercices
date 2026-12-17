// Exercice 1.2
export function ajouterJoueur(village, pseudo) {
	return { ...village, joueurs: [...village.joueurs, pseudo] };
}
