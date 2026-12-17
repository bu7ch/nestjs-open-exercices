// Exercice 1.4
export function attendre(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

// Exercice 1.5
export async function attendreEnParallele() {
	const debut = Date.now();
	await Promise.all([attendre(500), attendre(800)]);
	const ecoule = Date.now() - debut;
	console.log(`Temps écoulé : ${ecoule} ms`);
	return ecoule;
}

// Exercice 1.6
export function chargerJoueur(id, callback) {
	setTimeout(() => callback({ id, pseudo: 'Clémence' }), 100);
}

export function chargerJoueurPromesse(id) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (id) resolve({ id, pseudo: 'Clémence' });
			else reject(new Error('id manquant'));
		}, 100);
	});
}

// Exercice 1.7
export async function chargerJoueurAvecRepli(id) {
	try {
		return await chargerJoueurPromesse(id);
	} catch {
		return { pseudo: 'Invité' };
	}
}
