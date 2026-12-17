// Outils des tests de la partie 2 : lancer ton serveur comme tu le fais (`node serveur.mjs`) et lui parler.
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { connect } from 'node:net';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const racine = fileURLToPath(new URL('../../', import.meta.url));
export const PORT = 3000;
export const URL_SERVEUR = `http://localhost:${PORT}`;

/** Le texte de `<fichier>` (chemin depuis la racine du dépôt) ; s'il n'existe pas, l'erreur dit lequel créer. */
export function lire(fichier: string, exercices: string): string {
  if (!existsSync(join(racine, fichier))) throw new Error(`Fichier attendu : ${fichier} (${exercices}).`);
  return readFileSync(join(racine, fichier), 'utf8');
}

const portOccupe = () =>
  new Promise<boolean>((resolve) => {
    const socket = connect(PORT, 'localhost');
    socket.once('connect', () => (socket.destroy(), resolve(true)));
    socket.once('error', () => resolve(false));
  });

export interface Serveur {
  /** Ce que ton serveur a affiché (console.log et erreurs) depuis son démarrage. */
  sortie: () => string;
  arreter: () => Promise<void>;
}

/** Lance `node <fichier>` depuis son dossier, et attend qu'il réponde sur le port 3000. */
export async function lancerServeur(fichier: string, exercices: string): Promise<Serveur> {
  lire(fichier, exercices);
  if (await portOccupe()) {
    throw new Error(`Le port ${PORT} est déjà utilisé, sans doute par un serveur que tu as lancé : arrête-le (Ctrl+C dans son terminal), puis relance les tests.`);
  }
  let sortie = '';
  const processus: ChildProcess = spawn(process.execPath, [join(racine, fichier)], { cwd: dirname(join(racine, fichier)) });
  processus.stdout?.on('data', (d) => (sortie += d));
  processus.stderr?.on('data', (d) => (sortie += d));
  const fin = new Promise<void>((resolve) => processus.once('exit', () => resolve()));
  const arreter = async () => {
    if (processus.exitCode === null && processus.signalCode === null) processus.kill();
    await fin;
  };

  const limite = Date.now() + 10_000;
  while (Date.now() < limite) {
    if (processus.exitCode !== null) throw new Error(`node ${fichier} s'est arrêté au démarrage :\n${sortie}`);
    try {
      await fetch(URL_SERVEUR);
      return { sortie: () => sortie, arreter };
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  await arreter();
  throw new Error(`node ${fichier} ne répond pas sur le port ${PORT} après 10 secondes. Il a affiché :\n${sortie}`);
}

/**
 * Lance le serveur avant les tests d'un groupe et l'arrête après, même en cas d'échec.
 * Un fichier manquant ou un serveur qui ne démarre pas fait échouer chaque test avec la même explication.
 */
export function avecServeur(fichier: string, exercices: string): () => Promise<Serveur> {
  let serveur: Serveur | undefined;
  let erreur: unknown;
  beforeAll(async () => {
    try {
      serveur = await lancerServeur(fichier, exercices);
    } catch (e) {
      erreur = e;
    }
  }, 15_000);
  afterAll(() => serveur?.arreter());
  return async () => {
    if (!serveur) throw erreur;
    return serveur;
  };
}

/** Une requête vers ton serveur : le statut, le type de contenu et le corps (lu en JSON quand c'en est). */
export async function requete(chemin: string, options: { methode?: string; corps?: unknown; entetes?: Record<string, string> } = {}) {
  const reponse = await fetch(URL_SERVEUR + chemin, {
    method: options.methode ?? 'GET',
    headers: { ...(options.corps === undefined ? {} : { 'Content-Type': 'application/json' }), ...options.entetes },
    body: options.corps === undefined ? undefined : JSON.stringify(options.corps),
  });
  const texte = await reponse.text();
  const type = reponse.headers.get('content-type') ?? '';
  let corps: any = texte;
  if (type.includes('json')) {
    try {
      corps = JSON.parse(texte);
    } catch {
      // Le corps n'est pas du JSON valide : on le garde en texte, le test le montrera.
    }
  }
  return { statut: reponse.status, type, corps };
}

/** Un identifiant et un nom qui n'existent pas encore, pour ne pas dépendre de tes données. */
export const nouveauVillage = (nom = 'Clairval') => {
  const id = `test-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  return { id, nom: `${nom} ${id}` };
};
