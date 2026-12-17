// Chargé avant chaque fichier de test (setupFiles), les tiens compris quand ils sont jugés (parties 6 à 11).
//
// Un serveur ouvert sur un port au hasard, sans adresse (`listen(0)`, ce que fait Supertest à chaque
// requête), écoute sur toutes les adresses (`::`). Sur macOS, le système peut alors lui donner un port
// qu'un autre programme tient déjà sur 127.0.0.1 (un éditeur, une appli de bureau…). Supertest envoie sa
// requête à 127.0.0.1 : elle arrive chez cet autre programme, et le test reçoit de temps en temps un 200,
// un 401 ou un 404 inexplicable. Écouter sur 127.0.0.1 l'évite : le système y choisit un port libre.
//
// `listen(0, '127.0.0.1')` ne suffit pas : avec une adresse, Node ouvre le port un peu plus tard, et
// Supertest, qui le lit aussitôt, n'en trouve pas. On passe donc par `_listen2`, que Node appelle tout
// de suite, et dont il garde le nom exprès pour le code qui l'enveloppe, comme celui-ci.
import { Server } from 'node:net';

type Listen2 = (adresse: string | null | undefined, port: number, famille: number, ...reste: unknown[]) => void;
const serveur = Server.prototype as unknown as { _listen2: Listen2 };
const ouvrir = serveur._listen2;

serveur._listen2 = function (this: Server, adresse, port, famille, ...reste) {
  if (!adresse && port === 0) return ouvrir.call(this, '127.0.0.1', 0, 4, ...reste);
  return ouvrir.call(this, adresse, port, famille, ...reste);
};
