import { compiler, exporte, importer, lire } from './aide.js';

// TypeScript est vérifié comme le fait `npx tsc fichier.ts` : réglages par défaut, donc mode strict.
const compile = (fichier: string, verif: string, exercice: string) => {
  lire(fichier, exercice);
  const erreurs = compiler(fichier, verif);
  expect(erreurs, `TypeScript refuse de compiler :\n${erreurs.join('\n')}\n`).toEqual([]);
};

describe('Partie 1 · TypeScript, les bases (exercices 1.8 à 1.11, partie-1/types.ts)', () => {
  const fonction = (nom: string, exercice: string) => exporte<(...a: any[]) => any>('types.ts', nom, exercice);

  it('1.8 · compterLoups(village) compte les loups-garous ; Village est une interface exportée', async () => {
    const compterLoups = await fonction('compterLoups', '1.8');
    const joueurs = [
      { pseudo: 'Ana', role: 'loup-garou' },
      { pseudo: 'Bob', role: 'voyante' },
      { pseudo: 'Chloé', role: 'loup-garou' },
    ];
    expect(compterLoups({ nom: 'Lune Rousse', joueurs })).toBe(2);
    expect(compterLoups({ nom: 'Vide', joueurs: [] })).toBe(0);
    compile('types.ts', "const v: eleve.Village = { nom: 'Vide', joueurs: [] };\nconst n: number = eleve.compterLoups(v);", '1.8');
  });

  it('1.9 · ajouterVote(2) vaut 3, et le fichier compile', async () => {
    const ajouterVote = await fonction('ajouterVote', '1.9');
    expect(ajouterVote(2)).toBe(3);
    compile('types.ts', 'const n: number = eleve.ajouterVote(2);', '1.9');
  });

  it("1.10 · phaseSuivante() alterne jour et nuit, et TypeScript refuse phaseSuivante('matin')", async () => {
    const phaseSuivante = await fonction('phaseSuivante', '1.10');
    expect(phaseSuivante('jour')).toBe('nuit');
    expect(phaseSuivante('nuit')).toBe('jour');
    // `@ts-expect-error` : la compilation échoue si la ligne suivante n'est PAS une erreur.
    compile(
      'types.ts',
      "const p: eleve.Phase = eleve.phaseSuivante('jour');\n// @ts-expect-error : 'matin' n'est pas une Phase\neleve.phaseSuivante('matin');",
      '1.10',
    );
  });

  it('1.11 · presenterVillage(nom, tour?) accepte un ou deux arguments', async () => {
    const presenterVillage = await fonction('presenterVillage', '1.11');
    expect(presenterVillage('Lune Rousse', 3)).toBe('Lune Rousse, tour 3');
    expect(presenterVillage('Lune Rousse')).toBe('Lune Rousse');
    compile('types.ts', "const a: string = eleve.presenterVillage('Lune Rousse');\nconst b: string = eleve.presenterVillage('Lune Rousse', 3);", '1.11');
  });
});

describe('Partie 1 · Classes et décorateurs (exercices 1.12 à 1.14, partie-1/joueur.ts)', () => {
  let affiche: string[] = [];
  let module: Record<string, any> = {};

  beforeAll(async () => {
    // Ce que ton fichier affiche au chargement, avant toute instance.
    const espion = vi.spyOn(console, 'log').mockImplementation((...a) => void affiche.push(a.join(' ')));
    try {
      module = await importer('joueur.ts', '1.12');
    } catch {
      // Le fichier manque : chaque test le dira.
    } finally {
      espion.mockRestore();
    }
  });

  it('1.12 · la classe Joueur implémente JoueurDonnees, avec estVivant()', async () => {
    const Joueur = await exporte<new (p: string, r: string | null) => any>('joueur.ts', 'Joueur', '1.12');
    const joueur = new Joueur('Ana', null);
    expect(joueur.pseudo).toBe('Ana');
    expect(joueur.role).toBeNull();
    expect(new Joueur('Bob', 'voyante').role).toBe('voyante');
    expect(joueur.estVivant()).toBe(true);
    expect(lire('joueur.ts', '1.12')).toMatch(/class\s+Joueur\s+implements\s+JoueurDonnees\b/);
    compile(
      'joueur.ts',
      "const d: eleve.JoueurDonnees = new eleve.Joueur('Ana', null);\nconst v: boolean = new eleve.Joueur('Bob', 'voyante').estVivant();",
      '1.12',
    );
  });

  it('1.13 · @Journal() affiche « Classe chargée : Joueur » dès le chargement du fichier', () => {
    lire('joueur.ts', '1.13');
    expect(module.Joueur, 'termine d\'abord l\'exercice 1.12').toBeDefined();
    expect(lire('joueur.ts', '1.13')).toMatch(/@Journal\(\)/);
    expect(affiche).toContain('Classe chargée : Joueur');
  });

  it('1.14 · @Horodate() affiche « Déclarée à » suivi de l\'heure, en plus de @Journal()', () => {
    const source = lire('joueur.ts', '1.14');
    expect(source).toMatch(/@Horodate\(\)/);
    expect(source).toMatch(/@Journal\(\)/);
    expect(affiche.some((l) => /^Déclarée à \S*\d/.test(l)), `affiché au chargement : ${JSON.stringify(affiche)}`).toBe(true);
  });
});
