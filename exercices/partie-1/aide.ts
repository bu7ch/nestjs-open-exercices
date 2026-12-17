// Outils des tests de la partie 1 : charger tes fichiers de partie-1/ et les compiler comme `npx tsc`.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

export const racine = fileURLToPath(new URL('../../', import.meta.url));
export const chemin = (fichier: string) => join(racine, 'partie-1', fichier);

/** Le texte de `partie-1/<fichier>` ; si le fichier n'existe pas, l'erreur dit lequel créer. */
export function lire(fichier: string, exercice: string): string {
  if (!existsSync(chemin(fichier))) throw new Error(`Fichier attendu : partie-1/${fichier} (exercice ${exercice}).`);
  return readFileSync(chemin(fichier), 'utf8');
}

/** Charge `partie-1/<fichier>` et renvoie ses exports. */
export async function importer<T = Record<string, any>>(fichier: string, exercice: string): Promise<T> {
  lire(fichier, exercice);
  return (await import(/* @vite-ignore */ pathToFileURL(chemin(fichier)).href)) as T;
}

/** Un export de `partie-1/<fichier>`, avec un message qui rappelle le mot-clé `export`. */
export async function exporte<T = any>(fichier: string, nom: string, exercice: string): Promise<T> {
  const module = await importer(fichier, exercice);
  if (!(nom in module)) throw new Error(`partie-1/${fichier} n'exporte pas \`${nom}\` (exercice ${exercice}) : as-tu écrit \`export\` devant ?`);
  return module[nom] as T;
}

/**
 * Compile `partie-1/<fichier>` avec les réglages par défaut de TypeScript (ceux de `npx tsc fichier.ts`),
 * avec, à côté, un petit fichier qui utilise tes exports (`verif`). Renvoie les erreurs, une par ligne.
 */
export function compiler(fichier: string, verif: string): string[] {
  const dossier = mkdtempSync(join(tmpdir(), 'partie-1-'));
  try {
    const module = chemin(fichier).replace(/\.ts$/, '');
    const fichierVerif = join(dossier, 'verif.ts');
    writeFileSync(fichierVerif, `import * as eleve from ${JSON.stringify(module)};\n${verif}\n`);
    const programme = ts.createProgram([chemin(fichier), fichierVerif], { ...ts.getDefaultCompilerOptions(), noEmit: true });
    return ts.getPreEmitDiagnostics(programme).map((d) => {
      const message = ts.flattenDiagnosticMessageText(d.messageText, ' ');
      if (!d.file) return message;
      const { line } = d.file.getLineAndCharacterOfPosition(d.start ?? 0);
      const nom = d.file.fileName === fichierVerif ? 'le test' : `partie-1/${fichier}`;
      return `${nom}, ligne ${line + (d.file.fileName === fichierVerif ? 0 : 1)} : ${message}`;
    });
  } finally {
    rmSync(dossier, { recursive: true, force: true });
  }
}
