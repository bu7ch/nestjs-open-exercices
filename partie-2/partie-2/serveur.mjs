// Exercices 2.1 à 2.4
import { createServer } from 'node:http';

const villages = [
	{ id: '1', nom: 'Lune Rousse' },
	{ id: '2', nom: 'Bois-Dormant' },
];

function lireCorps(req) {
	return new Promise((resolve, reject) => {
		let donnees = '';
		req.on('data', (morceau) => (donnees += morceau));
		req.on('end', () => resolve(donnees));
		req.on('error', reject);
	});
}

function repondre(res, statut, valeur) {
	res.writeHead(statut, { 'Content-Type': 'application/json' });
	res.end(JSON.stringify(valeur));
}

const serveur = createServer(async (req, res) => {
	const url = new URL(req.url, 'http://localhost');
	const segments = url.pathname.split('/'); // ['', 'api', 'villages', '1']

	if (req.method === 'GET' && url.pathname === '/') {
		res.writeHead(200, { 'Content-Type': 'text/plain' });
		res.end('Bonjour !');
		return;
	}

	if (req.method === 'GET' && url.pathname === '/api/villages') {
		const resultat = url.searchParams.get('tri') === 'nom' ? [...villages].sort((a, b) => a.nom.localeCompare(b.nom)) : villages;
		repondre(res, 200, resultat);
		return;
	}

	if (req.method === 'GET' && segments.length === 4 && segments[1] === 'api' && segments[2] === 'villages') {
		const village = villages.find((v) => v.id === segments[3]);
		if (village) repondre(res, 200, village);
		else repondre(res, 404, { message: 'Village introuvable' });
		return;
	}

	if (req.method === 'POST' && url.pathname === '/api/villages') {
		const village = JSON.parse(await lireCorps(req));
		villages.push(village);
		repondre(res, 201, village);
		return;
	}

	repondre(res, 404, { message: 'Route inconnue' });
});

serveur.listen(3000, () => {
	console.log('Serveur démarré sur http://localhost:3000');
});
