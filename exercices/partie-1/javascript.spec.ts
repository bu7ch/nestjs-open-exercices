import { spawnSync } from 'node:child_process';
import { chemin, exporte, lire } from './aide.js';

describe('Partie 1 · Le JavaScript moderne (exercices 1.1 à 1.3)', () => {
  it('1.1 · decrire() (partie-1/decrire.mjs) donne la même phrase, en JavaScript moderne', async () => {
    const decrire = await exporte<(j: object) => string>('decrire.mjs', 'decrire', '1.1');
    expect(decrire({ pseudo: 'Ana', role: 'voyante' })).toBe('Ana est voyante');
    expect(decrire({ pseudo: 'Ana', role: null })).toBe('Ana est un rôle encore inconnu');
    expect(decrire({ pseudo: 'Ana' })).toBe('Ana est un rôle encore inconnu');
    const source = lire('decrire.mjs', '1.1');
    expect(source, 'plus de `var` : `const` (ou `let`)').not.toMatch(/\bvar\b/);
    expect(source, 'une fonction fléchée (`=>`)').toMatch(/=>/);
    expect(source, 'la déstructuration : `const { pseudo, role } = joueur`').toMatch(/\{[^}]*\bpseudo\b[^}]*\}\s*[=)]/);
    expect(source, 'un template literal : `${pseudo} est …`').toMatch(/`[^`]*\$\{/);
  });

  it('1.2 · ajouterJoueur() (partie-1/village.mjs) renvoie un nouveau village et ne modifie pas l\'original', async () => {
    const ajouterJoueur = await exporte<(v: object, p: string) => any>('village.mjs', 'ajouterJoueur', '1.2');
    const village = { nom: 'Lune Rousse', joueurs: ['Ana'] };
    const nouveau = ajouterJoueur(village, 'Bob');
    expect(nouveau.joueurs).toEqual(['Ana', 'Bob']);
    expect(nouveau.nom).toBe('Lune Rousse');
    expect(village.joueurs, 'le village d\'origine ne doit pas changer').toEqual(['Ana']);
    expect(nouveau, 'un nouveau village, pas le même objet').not.toBe(village);
    expect(nouveau.joueurs, 'un nouveau tableau : `[...village.joueurs, pseudo]`').not.toBe(village.joueurs);
  });

  it('1.2 · partie-1/main.mjs importe ajouterJoueur et s\'exécute sans erreur', () => {
    expect(lire('main.mjs', '1.2')).toMatch(/import\s*\{[^}]*\bajouterJoueur\b[^}]*\}\s*from\s*['"]\.\/village\.mjs['"]/);
    const r = spawnSync(process.execPath, [chemin('main.mjs')], { encoding: 'utf8' });
    expect(r.status, `node partie-1/main.mjs a échoué :\n${r.stderr}`).toBe(0);
  });

  it('1.3 · compterVotes() (partie-1/votes.mjs) compte les votes, et accepte zéro argument', async () => {
    const compterVotes = await exporte<(...a: string[]) => number>('votes.mjs', 'compterVotes', '1.3');
    expect(compterVotes()).toBe(0);
    expect(compterVotes('Ana', 'Ana', 'Bob', 'Ana')).toBe(2);
    expect(compterVotes('Zoé', 'Ana', 'Bob')).toBe(0);
    expect(compterVotes('personne', 'personne')).toBe(1);
  });
});

describe('Partie 1 · L\'asynchrone (exercices 1.4 à 1.7, partie-1/asynchrone.mjs)', () => {
  const fonction = (nom: string, exercice: string) => exporte<(...a: any[]) => any>('asynchrone.mjs', nom, exercice);

  it('1.4 · attendre(ms) renvoie une promesse tenue après ms millisecondes, sans valeur', async () => {
    const attendre = await fonction('attendre', '1.4');
    const debut = Date.now();
    const promesse = attendre(100);
    expect(promesse).toBeInstanceOf(Promise);
    expect(await promesse).toBeUndefined();
    expect(Date.now() - debut).toBeGreaterThanOrEqual(95);
  });

  it('1.5 · attendreEnParallele() attend 500 et 800 ms en même temps, et renvoie le temps écoulé', async () => {
    const attendreEnParallele = await fonction('attendreEnParallele', '1.5');
    const source = lire('asynchrone.mjs', '1.5');
    expect(source, 'avec `async`/`await`').toMatch(/\bawait\b/);
    expect(source, 'avec `Promise.all`').toMatch(/Promise\.all\s*\(/);
    const debut = Date.now();
    const ecoule = await attendreEnParallele();
    const mesure = Date.now() - debut;
    expect(mesure, 'environ 800 ms : si c\'est 1300, les délais s\'attendent l\'un l\'autre').toBeGreaterThanOrEqual(780);
    expect(mesure, 'environ 800 ms : si c\'est 1300, les délais s\'attendent l\'un l\'autre').toBeLessThan(1200);
    expect(typeof ecoule, 'la fonction renvoie le temps écoulé, en millisecondes').toBe('number');
    expect(ecoule).toBeGreaterThanOrEqual(780);
    expect(ecoule).toBeLessThan(1200);
  });

  it('1.6 · chargerJoueur(id, callback) appelle le callback plus tard, avec le joueur', async () => {
    const chargerJoueur = await fonction('chargerJoueur', '1.6');
    let recu: any;
    const fini = new Promise<void>((resolve) => chargerJoueur(7, (joueur: unknown) => ((recu = joueur), resolve())));
    expect(recu, 'le callback est appelé après un délai (setTimeout), pas tout de suite').toBeUndefined();
    await fini;
    expect(recu.id).toBe(7);
    expect(typeof recu.pseudo).toBe('string');
  });

  it('1.6 · chargerJoueurPromesse(id) renvoie une promesse du joueur, rompue si id manque', async () => {
    const chargerJoueurPromesse = await fonction('chargerJoueurPromesse', '1.6');
    const promesse = chargerJoueurPromesse(7);
    expect(promesse).toBeInstanceOf(Promise);
    const joueur = await promesse;
    expect(joueur.id).toBe(7);
    expect(typeof joueur.pseudo).toBe('string');
    await expect(chargerJoueurPromesse(), 'sans id, la promesse est rompue (reject)').rejects.toBeInstanceOf(Error);
  });

  it('1.7 · chargerJoueurAvecRepli(id) renvoie le joueur, ou { pseudo: \'Invité\' } en cas d\'erreur', async () => {
    const chargerJoueurAvecRepli = await fonction('chargerJoueurAvecRepli', '1.7');
    expect((await chargerJoueurAvecRepli(7)).id).toBe(7);
    expect(await chargerJoueurAvecRepli()).toEqual({ pseudo: 'Invité' });
  });
});
