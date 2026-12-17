// Exercices 2.8 à 2.14
import express from 'express';

const app = express();
const villages = [
	{ id: '1', nom: 'Lune Rousse' },
	{ id: '2', nom: 'Bois-Dormant' },
];

// Exercice 2.12
function journal(req, res, next) {
	console.log(`${req.method} ${req.url}`);
	next();
}

// Exercice 2.13
function exigerPseudo(req, res, next) {
	if (!req.headers['x-pseudo']) {
		res.status(400).json({ message: 'En-tête x-pseudo manquant' });
		return;
	}
	next();
}

app.use(journal);
app.use(express.json());

app.get('/api/villages', (req, res) => {
	const nom = req.query.nom;
	if (typeof nom === 'string') {
		res.json(villages.filter((v) => v.nom.toLowerCase().includes(nom.toLowerCase())));
		return;
	}
	res.json(villages);
});

app.get('/api/villages/:id', (req, res) => {
	const village = villages.find((v) => v.id === req.params.id);
	if (!village) {
		res.status(404).json({ message: 'Village introuvable' });
		return;
	}
	res.json(village);
});

app.post('/api/villages', exigerPseudo, (req, res) => {
	villages.push(req.body);
	res.status(201).json(req.body);
});

// Exercice 2.14 : en tout dernier
app.use((req, res) => {
	res.status(404).json({ message: 'Route inconnue' });
});

app.listen(3000, () => {
	console.log('Serveur démarré sur http://localhost:3000');
});
