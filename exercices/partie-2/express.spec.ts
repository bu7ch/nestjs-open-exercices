import { avecServeur, lire, nouveauVillage, requete } from './aide.js';

const PROJET = 'partie-2/projet';

describe('Partie 2 · npm et package.json (exercices 2.5 et 2.7, partie-2/projet/package.json)', () => {
  const paquet = (exercice: string) => {
    const texte = lire(`${PROJET}/package.json`, `exercice ${exercice}`);
    try {
      return JSON.parse(texte);
    } catch (e) {
      throw new Error(`${PROJET}/package.json n'est pas du JSON valide : ${(e as Error).message}`);
    }
  };

  it('2.5 · "type": "module" et un script start qui lance serveur.js', () => {
    const p = paquet('2.5');
    expect(p.type).toBe('module');
    expect(p.scripts?.start).toBe('node serveur.js');
    lire(`${PROJET}/serveur.js`, 'exercice 2.5');
  });

  it('2.7 · un script dev qui relance le serveur à chaque modification', () => {
    expect(paquet('2.7').scripts?.dev).toBe('node --watch serveur.js');
  });
});

describe('Partie 2 · Express et les middlewares (exercices 2.8 à 2.14, partie-2/projet/serveur.js)', () => {
  const serveur = avecServeur(`${PROJET}/serveur.js`, 'exercices 2.8 à 2.14');
  // Avec l'en-tête x-pseudo (exercice 2.13) : sans effet avant cet exercice.
  const creer = (village: object) => requete('/api/villages', { methode: 'POST', corps: village, entetes: { 'x-pseudo': 'Ana' } });

  it('2.8 · GET /api/villages renvoie le tableau en JSON, avec Express', async () => {
    await serveur();
    expect(lire(`${PROJET}/serveur.js`, 'exercice 2.8')).toMatch(/from\s+['"]express['"]/);
    const r = await requete('/api/villages');
    expect(r.statut).toBe(200);
    expect(r.type).toMatch(/^application\/json/);
    expect(Array.isArray(r.corps), `reçu : ${JSON.stringify(r.corps)}`).toBe(true);
    expect(r.corps.length).toBeGreaterThanOrEqual(1);
  });

  it('2.9 · GET /api/villages/:id renvoie le village, ou 404 « Village introuvable »', async () => {
    await serveur();
    const { corps: villages } = await requete('/api/villages');
    expect(villages[0], 'termine d\'abord l\'exercice 2.8').toBeDefined();
    const r = await requete(`/api/villages/${villages[0].id}`);
    expect(r.statut).toBe(200);
    expect(r.corps).toEqual(villages[0]);
    const absent = await requete('/api/villages/village-qui-n-existe-pas');
    expect(absent.statut).toBe(404);
    expect(absent.corps).toEqual({ message: 'Village introuvable' });
  });

  it('2.10 · POST /api/villages ajoute req.body et le renvoie avec un statut 201', async () => {
    await serveur();
    const village = nouveauVillage();
    const r = await creer(village);
    expect(r.statut, `reçu : ${JSON.stringify(r.corps)}`).toBe(201);
    expect(r.corps, 'as-tu ajouté app.use(express.json()) ?').toEqual(village);
    expect((await requete(`/api/villages/${village.id}`)).corps).toEqual(village);
  });

  it('2.11 · GET /api/villages?nom=… ne garde que les noms qui le contiennent, sans tenir compte de la casse', async () => {
    await serveur();
    const village = nouveauVillage('Pleine Lune');
    expect((await creer(village)).statut, 'termine d\'abord l\'exercice 2.10').toBe(201);
    const r = await requete(`/api/villages?nom=${encodeURIComponent(village.id.toUpperCase())}`);
    expect(r.statut).toBe(200);
    expect(r.corps).toEqual([village]);
    const tous = (await requete('/api/villages?nom=pLEINE lUNE')).corps;
    expect(tous).toContainEqual(village);
    for (const v of tous) expect(v.nom.toLowerCase()).toContain('pleine lune');
    expect((await requete('/api/villages?nom=aucun-village-ne-s-appelle-ainsi')).corps).toEqual([]);
  });

  it('2.12 · le middleware journal affiche la méthode et l\'URL de chaque requête', async () => {
    const { sortie } = await serveur();
    await requete('/api/villages?nom=journal');
    await creer(nouveauVillage());
    await new Promise((r) => setTimeout(r, 100));
    expect(sortie(), 'la ligne de GET /api/villages?nom=journal').toMatch(/GET\b.*\/api\/villages\?nom=journal/);
    expect(sortie(), 'la ligne de POST /api/villages').toMatch(/POST\b.*\/api\/villages/);
  });

  it('2.13 · exigerPseudo : POST /api/villages sans en-tête x-pseudo répond 400, avec il réussit', async () => {
    await serveur();
    const sans = await requete('/api/villages', { methode: 'POST', corps: nouveauVillage() });
    expect(sans.statut).toBe(400);
    expect(sans.corps).toEqual({ message: 'En-tête x-pseudo manquant' });
    expect((await creer(nouveauVillage())).statut).toBe(201);
    expect((await requete('/api/villages')).statut, 'seulement sur POST /api/villages : GET passe sans en-tête').toBe(200);
  });

  it('2.14 · une route inventée répond 404 { "message": "Route inconnue" }, les autres ne changent pas', async () => {
    await serveur();
    const r = await requete('/une/route/inventee');
    expect(r.statut).toBe(404);
    expect(r.corps).toEqual({ message: 'Route inconnue' });
    expect((await requete('/api/villages')).statut).toBe(200);
  });
});
