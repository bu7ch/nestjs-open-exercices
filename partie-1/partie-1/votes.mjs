// Exercice 1.3
export function compterVotes(cible = 'personne', ...votes) {
	return votes.filter((vote) => vote === cible).length;
}

console.log(compterVotes()); // 0
