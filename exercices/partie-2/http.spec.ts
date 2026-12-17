import { avecServeur, nouveauVillage, requete } from './aide.js';

describe('Partie 2 · Le module http (exercices 2.1 à 2.4, partie-2/serveur.mjs)', () => {
  const serveur = avecServeur('partie-2/serveur.mjs', 'exercices 2.1 à 2.4');

  it('2.1 · GET / répond « Bonjour ! » en texte brut', async () => {
    await serveur();
    const r = await requete('/');
    expect(r.statut).toBe(200);
    expect(r.type).toMatch(/^text\/plain/);
    expect(r.corps.trim()).toBe('Bonjour !');
  });

  it('2.2 · GET /api/villages renvoie un tableau de villages en JSON (id et nom)', async () => {
    await serveur();
    const r = await requete('/api/villages');
    expect(r.statut).toBe(200);
    expect(r.type).toMatch(/^application\/json/);
    expect(Array.isArray(r.corps), `reçu : ${JSON.stringify(r.corps)}`).toBe(true);
    expect(r.corps.length).toBeGreaterThanOrEqual(1);
    for (const v of r.corps) {
      expect(v.id, `chaque village a un id : ${JSON.stringify(v)}`).toBeDefined();
      expect(typeof v.nom, `chaque village a un nom : ${JSON.stringify(v)}`).toBe('string');
    }
  });

  it('2.2 · toute autre requête : 404 et { "message": "Route inconnue" } en JSON', async () => {
    await serveur();
    for (const [chemin, methode] of [['/api/inconnue', 'GET'], ['/api/villages', 'PUT']]) {
      const r = await requete(chemin, { methode });
      expect(r.statut, `${methode} ${chemin}`).toBe(404);
      expect(r.type, `${methode} ${chemin}`).toMatch(/^application\/json/);
      expect(r.corps, `${methode} ${chemin}`).toEqual({ message: 'Route inconnue' });
    }
  });

  it('2.3 · GET /api/villages/:id renvoie le village, ou 404 s\'il n\'existe pas', async () => {
    await serveur();
    const { corps: villages } = await requete('/api/villages');
    expect(villages[0], 'termine d\'abord l\'exercice 2.2').toBeDefined();
    const r = await requete(`/api/villages/${villages[0].id}`);
    expect(r.statut).toBe(200);
    expect(r.corps).toEqual(villages[0]);
    expect((await requete('/api/villages/village-qui-n-existe-pas')).statut).toBe(404);
  });

  it('2.3 · GET /api/villages?tri=nom trie par nom', async () => {
    await serveur();
    const { corps: villages } = await requete('/api/villages');
    const r = await requete('/api/villages?tri=nom');
    expect(r.statut).toBe(200);
    const attendu = [...villages].sort((a, b) => a.nom.localeCompare(b.nom));
    expect(r.corps.map((v: any) => v.nom)).toEqual(attendu.map((v) => v.nom));
  });

  it('2.4 · POST /api/villages ajoute le village et le renvoie avec un statut 201', async () => {
    await serveur();
    const village = nouveauVillage();
    const r = await requete('/api/villages', { methode: 'POST', corps: village });
    expect(r.statut).toBe(201);
    expect(r.type).toMatch(/^application\/json/);
    expect(r.corps).toEqual(village);
    const { corps: villages } = await requete('/api/villages');
    expect(villages, 'le village est ajouté au tableau en mémoire').toContainEqual(village);
  });
});
