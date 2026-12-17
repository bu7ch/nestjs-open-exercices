# NestJS Open · Übungen

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · **Deutsch** · [한국어](README.ko.md) · [简体中文](README.zh.md)

Das Übungs-Repository des Kurses [NestJS Open](https://github.com/bu7ch/nestjs-open). Hier schreibst du deine Übungen: von kleinen Dateien in Teil 1 und 2 bis zu deinem **Marktplatz** ab Teil 3. Tests sagen dir, ob jede Übung gelöst ist.

## Loslegen

1. **Forke** dieses Repository (Button *Fork* auf GitHub) und klone dann deinen Fork.
2. Installiere und starte:

   ```bash
   npm install
   npm run start:dev
   ```

3. Mach die Übungen eines Kursteils: in `partie-1/` und `partie-2/` für die ersten beiden, danach in `src/`.
4. Prüfe sie:

   ```bash
   npm run test:partie-1   # die Übungen aus Teil 1 (in partie-1/)
   npm run test:partie-2   # die Übungen aus Teil 2 (in partie-2/; Port 3000 muss frei sein)
   npm run test:partie-3   # die Übungen aus Teil 3
   npm run test:partie-4   # die Übungen aus Teil 4
   npm run test:partie-5   # die Übungen aus Teil 5 (Datenbank gestartet)
   npm run test:partie-6   # die Übungen aus Teil 6 (deine eigenen Tests, Datenbank gestartet)
   npm run test:partie-7   # die Übungen aus Teil 7 (Authentifizierung, Datenbank gestartet)
   npm run test:partie-8   # die Übungen aus Teil 8 (Lebenszyklus einer Anfrage, Datenbank gestartet)
   npm run test:partie-9   # die Übungen aus Teil 9 (eine saubere API entwerfen, Datenbank gestartet)
   npm run test:partie-10  # die Übungen aus Teil 10 (Produktivbetrieb, Datenbank UND Redis gestartet)
   npm run test:partie-11  # die Übungen aus Teil 11 (Echtzeit, Job-Queues, Webhooks; Datenbank UND Redis)
   npm test                # alle Teile
   ```

   Oder eine einzelne Übung, über ihre Nummer:

   ```bash
   npm run exo 5.7
   ```

   Wenn kein Test die Übung prüft, sagt dir der Befehl das und listet die Übungen auf, die geprüft werden.

Ein fehlschlagender Test sagt dir, **welche Übung** er prüft (`3.6 · …`), und oft auch, was fehlt. Am Anfang ist alles rot: Das ist normal.

Bei jedem `push` führt GitHub Actions dieselben Tests auf deinem Fork aus (Tab *Actions*). Der Job `exercices` ist optional: Er darf rot sein, solange du nicht fertig bist.

## Bei einem anderen Teil einsteigen

Jeder Teil baut auf dem vorherigen auf. Wenn du feststeckst oder die ersten Teile schon kennst, kannst du mit der Lösung des vorherigen Teils starten:

```bash
npm run reprendre 6    # startet Teil 6, mit der Lösung von Teil 5
```

- `src/` und `test/` werden **komplett ersetzt**. Die anderen Dateien der Lösung (`Dockerfile`, `compose.yaml`…) werden über deine kopiert.
- Der Befehl startet nicht, wenn du Arbeit hast, die nicht in Git gespeichert ist (`git commit`). So kannst du deinen alten Code immer zurückholen.
- Er lädt die Lösung herunter: Du brauchst Internet. Er fasst weder deine `.env` noch deine Datenbank noch `bonus-nba/` an. Er zeigt die Variablen an, die in deiner `.env` fehlen, und den Befehl, der die Tabellen anlegt.
- Wenn deine Datenbank schon die Tabellen eines früheren Versuchs enthält, schlägt die Migration fehl. `docker compose down -v` löscht die Datenbank **mit allen ihren Daten**, danach legt `docker compose up -d` eine leere an.

## Was die Tests prüfen (und was nicht)

- Sie prüfen das **Verhalten** (die URLs, die Statuscodes, die zurückgegebenen Daten, die Validierungsmeldungen) und ein paar Strukturentscheidungen, die der Kurs verlangt (`ProduitsModule`, `ProduitsService`…, an den Stellen, die `npx nest g` erzeugt).
- Ab Teil 4 starten sie deine Anwendung **wie in echt**: Sie führen deine `main.ts` aus (mit ihrer `ValidationPipe` und ihrem `ConfigService`) – oder dein `configurerApp`, sobald du es in Teil 6 geschrieben hast.
- Sie **lesen nie deine `.env`**: Jeder Test liefert seine Variablen selbst (`PORT`, `NOMBRE_MAX_PRODUITS`, `DB_*`, `JWT_SECRET`, `REDIS_*`…). Behalte deine `.env` für `npm run start:dev`.
- In Teil 9 wird deine `src/configurer-swagger.ts`, falls vorhanden, nach `configurerApp` aufgerufen, **vor** `app.init()` (wie im Kurs).
- Sie prüfen keine „manuellen“ Übungen: installieren, den Port ändern, eine Injection absichtlich kaputt machen, um den Fehler zu lesen. Die hakst du selbst auf der Website ab.
- Sie bewerten nicht den Stil deines Codes.

## Datenbank (ab Teil 5)

Das Repository liefert eine `compose.yaml`: ein PostgreSQL 16 mit dem Benutzer, dem Passwort und der Datenbank `marketplace` (die aus deiner `.env`, für `npm run start:dev`, die Migrationen und `npm run seed`), dazu eine zweite Datenbank, **`marketplace_test`**. Sie ist für die Tests reserviert und wird beim ersten Start von `docker/initdb/` angelegt.

```bash
docker compose up -d      # oder: podman compose up -d
```

Das ist die Datei, die du im Kurs in Übung 5.1 schreibst (unter dem Namen `docker-compose.yml`): Lies sie, aber leg keine zweite an, Docker würde `compose.yaml` vorziehen. Wenn dein Volume schon vor `docker/initdb/` existierte (dann wird die Testdatenbank nicht angelegt), leg sie von Hand an:

```bash
docker compose exec db psql -U marketplace -d marketplace -c 'CREATE DATABASE marketplace_test;'
```

Ab Teil 10 startet dieselbe `compose.yaml` auch **Redis** (`redis:7-alpine`, Port 6379): Die Tests von Teil 10 verbinden sich mit `REDIS_HOST=localhost` und `REDIS_PORT=6379` (festgelegt in `vitest.config.ts`, überschreibbar: `REDIS_PORT=56379 npm test`). Wenn dein Datenbank-Container schon läuft, reicht `docker compose up -d redis`.

Die Tests verbinden sich mit `DB_HOST=localhost`, `DB_PORT=5432`, `DB_USER=marketplace`, `DB_PASSWORD=marketplace` und `DB_NAME=marketplace_test` (festgelegt in `vitest.config.ts`, überschreibbar: `DB_PORT=55432 npm test`). Sie **lehnen jede Datenbank ab, deren Name nicht auf `_test` endet**: Sie löschen nämlich deren Tabellen. Jede Testdatei startet mit neuen, leeren Tabellen, die nach deinen Entities neu erstellt werden. Die Migrationen (Übungen 5.14 bis 5.16) werden getrennt getestet: Sie laufen auf einer geleerten Datenbank. Wenn PostgreSQL nicht antwortet, sagt dir die Meldung, dass du `docker compose up -d` starten sollst.

Sobald deine Anwendung an die Datenbank angeschlossen ist (Teil 5), können die Tests von Teil 3 und 4 auf deinem Code nicht mehr bestehen: Sie erwarten Produkte im Speicher gleich beim Start und eine synchrone Methode `categories()`. Das ist normal: Starte `npm run test:partie-5`, nicht `npm test`. Für die Lösungen gilt dasselbe: Jede wird nur von den Tests ihres Teils geprüft.

Ebenso bestehen nach Teil 6 (Abschnitt d) vier Tests von Teil 5 auf deinem Code nicht mehr, und das ist gewollt: Im Test leert deine Anwendung die Datenbank bei jedem Start (`dropSchema`) und legt sie mit `synchronize` an (Übung 5.14 erwartet `synchronize: false`, und drei Tests starten die Anwendung neu und erwarten, ihre Daten wiederzufinden).

## Die Lösungen

Die Lösungen liegen nicht in diesem Branch, damit du nicht zufällig darüber stolperst: Sie sind im Branch `solutions` des Kurs-Repositorys. Um die Lösung eines Teils zu lesen, **nachdem** du es selbst versucht hast:

```bash
npm run solution 5     # kopiert sie nach solutions/partie-5/, ohne deinen Code anzufassen
```

Der Ordner `solutions/` wird von Git ignoriert: Du kannst ihn löschen, wann du willst. `solutions/partie-N/src` enthält die Lösung von Teil N (`solutions/partie-1/partie-1` und `solutions/partie-2/partie-2` für die ersten beiden). Sie hat zwei Aufgaben: zeigen, dass die Übungen machbar sind (GitHub Actions prüft, dass jede Lösung ihre Tests besteht), und dir helfen, **nachdem** du es versucht hast. Jede Lösung ist eine vollständige Kopie von `src/`: Die Lösung von Teil 4 übernimmt die von Teil 3. Ab Teil 6 enthält sie auch, was du außerhalb von `src/` schreibst: `test/`, `.env.test`, `vitest.config.unit.ts` und `vitest.config.e2e.ts`; in Teil 10 `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` und `.github/workflows/ci.yml`. Seit Teil 8 stehen die Testvariablen der Lösung in `vitest.config.e2e.ts` (und nicht in einer `.env.test`).

```bash
npm run verifier:solutions      # alle Lösungen
npm run verifier:solutions 3    # nur Teil 3
```

## Abgedeckte Teile

| Teil | Von Tests geprüfte Übungen | Geprüfte Bonusübungen | Selbst zu prüfen |
|---|---|---|---|
| 1 · JavaScript und TypeScript | 1.1 bis 1.5 (`decrire`, `ajouterJoueur` und `main.mjs`, `compterVotes`, `attendre`, `attendreEnParallele`), 1.6 und 1.7 (`chargerJoueur`, `chargerJoueurPromesse`, `chargerJoueurAvecRepli`), 1.8 bis 1.11 (`types.ts` kompiliert, `phaseSuivante('matin')` abgelehnt), 1.12 bis 1.14 (`Joueur`, `@Journal()`, `@Horodate()`) | — | die Ausgabe von `main.mjs` (1.2) und von `.then()` (1.4) |
| 2 · Node.js und ein erster Server | 2.1 bis 2.4 (`partie-2/serveur.mjs`, so gestartet, wie er ist), 2.5 und 2.7 (`package.json`: `type`, `start`, `dev`), 2.8 bis 2.14 (`partie-2/projet/serveur.js`: Express-Routen, Filter, Log, `x-pseudo`, 404) | — | 2.6 (die Fragen), der Neustart durch `npm run dev` (2.7) |
| 3 · Dein erster NestJS-Server | 3.4 bis 3.11 (Produkte, Kategorien, Module, Services) | — | 3.1 bis 3.3, 3.12 |
| 4 · Daten validieren | 4.1, 4.2, 4.4 bis 4.13 (DTOs, class-validator, Pipes, `.env` und `ConfigService`) | 4.14 bis 4.16 (Joi, Zod), 4.17 bis 4.22 (NBA-Projekt) | 4.3; die genaue Meldung von 4.13; `z.infer` (4.15) und das Anschließen der Zod-Pipe an die Route (4.16) |
| 5 · Datenbank | 5.1 (TypeORM-Verbindung), 5.3 bis 5.18 (Entities, Repository, Relationen, Cascade, `409`, Migrationen, Testdaten) | 5.22 bis 5.24 (GraphQL) | 5.1 (Docker/Podman, `.env`), 5.2; die Beobachtungen mit `\dt`/`\d`/`psql`; der SQL-Fehler von 5.13 (`varianteId` 999); die Skripte `migration:*` und `seed` in `package.json`, `migration:show` und der `synchronize`-Versuch in 5.16; das zweite Feld des `@InputType` (5.24); 5.19 bis 5.21 (Prisma) |
| 6 · Deine API testen | 6.1 bis 6.6, 6.9, 6.11 bis 6.16 (deine Unit-Tests, Test-Doubles, End-to-End-Tests, Testdatenbank, Testabdeckung: siehe unten) | — | 6.7, 6.8, 6.10 (absichtlich kaputt machen und den Fehler notieren); „sieh sie fehlschlagen“ (6.1, 6.3); das `curl` und das Präfix `v1` in 6.11; `\dt` und `DB_NAME=marketplace npm run test:e2e` (6.12); „notiere, welcher Test fällt“ und die fünf Durchläufe (6.14); die Prozentwerte und der HTML-Bericht (6.15); der faule Test und die auf 100 gesetzte Schwelle (6.16) |
| 7 · Authentifizierung | 7.2 (Entity `Compte`, Migration), 7.4 bis 7.6 (Registrierung, argon2, `409`, Login, JWT, `Identifiants invalides`, falscher Hash), 7.8 bis 7.10 (globaler Guard, `@Public()`, abgelehnte Tokens, `GET /api/auth/moi`), 7.12 bis 7.14 (Rollen, Reihenfolge der Guards, Besitz der Produkte), 7.15 bis 7.17 (Refresh-Token, Rotation, Wiederverwendung, Logout, `jwtid`), 7.18 bis 7.20 (Throttler, `THROTTLE_ACTIF`, helmet, CORS) | 7.21, 7.22 (Passport), 7.25 (Clerk, mit Schlüsseln, die der Test erzeugt) | 7.1, 7.3, 7.7 (Skripte außerhalb der Anwendung); `\d comptes` (7.2), das Dekodieren von Hand (7.5), die Zeitmessungen (7.6); **deine eigenen Tests** (Unit-Test in 7.4, End-to-End-Tests in 7.10, 7.12, 7.16, 7.18, 7.20) und die Anpassung derer aus Teil 6 (7.8); absichtlich kaputt machen und notieren: 7.11, 7.13, 7.17, das Mitzählen in 7.19; die beiden Sitzungen in 7.17; `curl -i` (7.20); 7.23, 7.24, 7.26 |
| 8 · Der Lebenszyklus einer Anfrage | 8.4 (`RequeteIdMiddleware`, `X-Request-Id`), 8.6 (`/sante` ausgenommen, `X-Serveur`), 8.7 (Bestellstatus, Migration, `@StatutRequis`, `POST /api/commandes/:id/expedier`), 8.8 (`GET /api/vendeurs/:vendeurId/commandes` nur für den Besitzer und den Admin), 8.9 (die unsinnige ID antwortet mit `400`), 8.11 (internes Feld verborgen), 8.12 (`DelaiMaximalInterceptor`), 8.13 (`{ data }`), 8.14 bis 8.16 (`ToutesExceptionsFilter`, `409` aus den SQL-Codes, stummer `500`); **deine Tests** zu 8.4, 8.10, 8.11, 8.14 und 8.16, per Mutation bewertet | — | 8.1 bis 8.3 (deine Tests zur Reihenfolge im Lebenszyklus); 8.5 (das Log und die rund zwanzig Durchläufe); „absichtlich kaputt machen“ in 8.9; die Demo-Route in 8.12 und was sie bedeutet; die Tests, die in 8.13 fallen; die geänderte Meldung in 8.15; das vergessene `vi.restoreAllMocks()` in 8.16; die *funktionale* Middleware in 8.6 (nur der Header wird geprüft) |
| 9 · Eine saubere API entwerfen | 9.1 (`configurerSwagger`: Titel, Beschreibung, `addBearerAuth`, Routen, `/docs` und `/docs-json` ohne Token, Aufruf in `main.ts`), 9.2 (`ProduitReponseDto` beschrieben, `@ApiOkResponse`, `@ApiTags`, `@ApiBearerAuth` außer auf den `@Public()`-Routen), 9.4 bis 9.6 (`VERSION_NEUTRAL`, `/v2`, `/v1` mit `404`, `Deprecation`/`Sunset`, `deprecated`, die Details in beiden Welten), 9.7 bis 9.9 (Paginierung, Grenzen, `meta`, `@Type`, `ApiExtraModels`, Cursor, doppelter Eintrag auf den Seiten nach einem Hinzufügen), 9.10 und 9.11 (Filter, gefilterte Gesamtzahl, `prixMin`/`prixMax`, aktive Produkte, Sortierung per Whitelist, Gleichstandsregel), 9.12 (Rangliste der Verkäufer per Aggregation), 9.13 (`champs`), 9.14 (`ErreurDto`, `ApiErreurs`, keine offene Referenz); **dein Test** des eingefrorenen Vertrags (9.15), per Mutation bewertet | die Suche mit maskiertem `%` und `_` (Abschnitt d, von keiner Übung verlangt) | Authorize und der Versuch in `/docs` (9.1); das leere Schema ohne `@ApiProperty` (9.2); 9.3 (deine Tests des Dokuments, der Aufruf nach `app.init()`, die `NODE_ENV`-Regel); **deine Tests** zu 9.4 bis 9.14; „notiere die Meldung“ und `/docs-json` ohne `ApiExtraModels` (9.8, 9.14); der Wegwerf-Branch `id DESC, (SELECT 1/0)` und der Test ohne das `if` der Gleichstandsregel (9.11); `-u`, der Diff und dein Satz zur inkompatiblen Änderung (9.15) |
| 10 · Produktivbetrieb | 10.1 (Validierung der gesamten Umgebung, einzeilige Meldung), 10.2 (Startverweigerung, Code 1; `/docs` mit `404` in Produktion), 10.3 (`data-source.ts` und `migration:show` ohne `.env`), 10.4 bis 10.6 (mehrstufiges Dockerfile, `USER` nicht root, `CMD` auf `node`, `.dockerignore`, Reihenfolge der Layer, kein Secret in `ENV`/`ARG`), 10.7 (`compose.yaml`: Services, Healthchecks, `depends_on` und Bedingungen, Variablen), 10.8 (Redis-Validierung, `RedisThrottlerStorage`, Zähler, die einen Neustart überleben), 10.10 (`/sante` und `/sante/pret`, 503 bei abgeschalteter Datenbank oder abgeschaltetem Redis, `@SkipThrottle`, Ausnahme `sante{/*reste}`), 10.11 (`creerLogger`, Parameter der Middleware, JSON-Logs der kompilierten Anwendung), 10.12 (`GET /api/demo/longue`, `SIGTERM`, das die Anfrage zu Ende laufen lässt, `stop_grace_period`), 10.13 und 10.14 (der Workflow: Services, Build, Migrationen, Job `image`, GHCR), 10.15 (`compose.prod.yaml`, `trust proxy`); **deine Tests** zu 10.1, 10.10, 10.11 und 10.15, per Mutation bewertet, deine Missbrauchs-Datei zweimal gestartet (10.8) | — | siehe Abschnitt „Teil 10“: die Messungen (Größen, Zeiten, `CACHED`, Kontext), `Dockerfile.fuite` und `docker history`, alles, was mit `docker compose` gestartet wird (10.7 bis 10.12), 10.9, der Push, der Tab Actions, actionlint und die fehlerhafte Migration (10.13), GHCR (10.14), der Start von `compose.prod.yaml` (10.15) |
| 11 · Zum Vertiefen | 11.1 (`vendeur:suivre`, Raum `vendeur:<id>`, Bestätigung `{ ok: true }`, `commande:creee` nur an den betroffenen Verkäufer), 11.2 (DTO, `ErreursWsFilter`: Validierungsfehler und unbekannter Verkäufer in der Bestätigung), 11.3 (der globale Guard lässt die Gateways durch; `cors` des Gateways, `mechant.example` abgelehnt), 11.4 (`Jeton manquant`, `Jeton invalide ou expiré`, Besitzer oder Admin, nichts für die anderen), 11.5 (jeder seine Zeilen, `Commande` → Käufer aus dem Token befüllt und seine Migration, Raum `compte:<id>`, `commande:statut` nur an den Käufer), 11.6 (Nachholen in der Bestätigung, `disconnect()`/`connect()` und echte Unterbrechung), 11.7 (verzögerter Job `expiration` / `expiration-<id>` mit der Verzögerung `DELAI_PAIEMENT_MS`, `annulee` und `ignoré`, `commande:statut`, in echt mit 200 ms), 11.8 (`marquerPayee`: `payee`, Job aus Redis entfernt), 11.9 (der Job überlebt den Neustart; zwei Instanzen und `RedisIoAdapter`) | 11.10 bis 11.12 (CSV-Import: `202`, `GET /api/imports/:id`, Wiederholungen ohne Duplikate, Backoff, `UnrecoverableError`, `jobId` per Fingerabdruck), 11.13 bis 11.15 (signierter Webhook: roher Body, `rawBody` in `main.ts`, `400` bei falschen, fehlenden, alten Signaturen oder verändertem Body, Duplikat, gleichzeitige Zustellungen, Ausfall und dann erneute Zustellung, unbekannte Bestellung) | siehe Abschnitt „Teil 11“: die typisierten Interfaces (11.1), die Versuche „absichtlich kaputt machen“ und was du dabei notierst (11.2, 11.3, 11.7, 11.8, 11.9, 11.13, 11.14), **deine eigenen Tests** (nicht bewertet), die Sätze, die du schreiben sollst (11.12, 11.15) |

Für Teil 1 und 2 schreibst du jede Übung in die Datei, die ihre Aufgabe nennt, unter `partie-1/` oder `partie-2/`, und **exportierst**, was sie verlangt: Die Tests importieren es. Die Tests von Teil 2 starten deinen Server mit `node`, so wie du, auf Port 3000: Stopp deinen eigenen Server, bevor du sie startest. Express ist schon im Hauptverzeichnis installiert; dein `npm install express` in `partie-2/projet/` (2.8) stört nicht.

Für Teil 4 sind `class-validator`, `class-transformer`, `@nestjs/config`, `joi` und `zod` schon in der `package.json`: `npm install` reicht.

Das **NBA-Bonusprojekt** (Übungen 4.17 bis 4.22) ist ein eigenes Projekt: Schreib es im Ordner `bonus-nba/src/` (mit eigener `main.ts` und eigenem `app.module.ts`, `equipes/`, `joueurs/`…), nicht in `src/`. Es teilt die Abhängigkeiten des Repositorys (und die `.env` im Hauptverzeichnis: Füg dort `NOMBRE_MAX_JOUEURS` hinzu). Starte es mit `npm run start:nba`, teste es mit `npm run test:partie-4`.

Die Joi- und Zod-Bonusübungen prüfen das Verhalten, nicht die Bibliothek: Übung 4.14 besteht auch mit deiner Validierung aus 4.13. Übung 4.16 testet nur deine `ZodValidationPipe`: An `POST /api/produits` angeschlossen, würde sie die Regeln aus den Übungen 4.5 bis 4.7 ersetzen (Varianten, überzählige Felder), die der restliche Kurs beibehält.

Für Teil 5 sind `@nestjs/typeorm`, `typeorm` und `pg` schon in der `package.json`, ebenso die Pakete des GraphQL-Bonus (`@nestjs/graphql`, `@nestjs/apollo`, `@apollo/server`, `graphql`, `@as-integrations/express5`): `npm install` reicht. Schreib deine Migrationen in `src/migrations/` (der Pfad aus dem Kurs): Die Tests führen sie von dort aus. Das Skript `src/seed.ts` wird von den Tests auf der Testdatenbank ausgeführt (nie auf `marketplace`).

Der **GraphQL-Bonus** (Übungen 5.22 bis 5.24) wird im Marktplatz gemacht, neben der REST-API. Seine Tests (`bonus-graphql.spec.ts`) werden **übersprungen** (*skipped*), solange keine Datei in `src/` `GraphQLModule.forRoot(...)` aufruft: Ohne den Bonus bleibt `npm run test:partie-5` grün. Der **Prisma-Bonus** (Übungen 5.19 bis 5.21) wird nicht getestet: Der Kurs macht ihn in einem separaten NestJS-Projekt, mit eigener Datenbank, einem generierten Client (`prisma generate`) und der CLI `prisma migrate dev` – nichts davon gehört in dieses Repository.

## Teil 6: deine Tests, von Tests bewertet

In Teil 6 schreibst **du** Tests. Die Tests des Repositorys prüfen also deine Tests. Sie schauen weder auf ihre Form noch auf ihre Namen: Sie führen sie aus.

**Die Befehle aus dem Kurs.** Hier startet `npm test` die Tests des Repositorys (alle Teile). Für DEINE Tests nimm:

| Der Kurs sagt | Hier tippst du | Was das startet |
|---|---|---|
| `npm test` | `npm run test:unit` | deine Unit-Tests, `src/**/*.spec.ts` (Konfiguration: `vitest.config.unit.ts`) |
| `npm run test:watch` | `npm run test:unit:watch` | dieselben, bei jedem Speichern neu gestartet |
| `npm run test:e2e` | `npm run test:e2e` | deine End-to-End-Tests, `test/**/*.e2e-spec.ts` (Konfiguration: `vitest.config.e2e.ts`) |
| `npm run test:cov` | `npm run test:cov` | deine Unit-Tests, mit Testabdeckung |

Die beiden Konfigurationsdateien sind die eines Projekts, das `nest new` erzeugt, mit einem Unterschied: `include` beschränkt sich auf `src/` und `test/` (der Kurs schreibt `**/*.spec.ts`, was hier auch die Tests des Repositorys und die der Lösungen einsammeln würde). Wo der Kurs `vitest.config.ts` ändert (6.15, 6.16), änderst du `vitest.config.unit.ts`.

**Wie deine Tests bewertet werden** (`npm run test:partie-6`):

1. Dein Projekt wird **in einen temporären Ordner kopiert** (dein Repository wird nie verändert), und deine Tests laufen dort mit Vitest. Sie müssen alle bestehen. Während deiner **Unit-Tests** ist die Datenbank nicht erreichbar: Sie dürfen sie nicht brauchen (6.6: Test-Doubles). Deine **End-to-End-Tests** zielen auf die Testdatenbank des Repositorys (die Variablen `DB_*` sind vorgegeben). Der Rest (`NOMBRE_MAX_PRODUITS`…) muss aus deiner `.env.test` kommen, die du also committen musst (sie enthält keine Secrets).
2. Dann werden sie mehrmals neu gestartet, jedes Mal mit **einem absichtlich eingebauten Bug** in deinem Code: eine Preisstufe, die um eins verschoben ist, eine Summe, die nicht mehr gerundet wird, eine akzeptierte Menge 0, ein erlaubter Übergang `livree → annulee`, ein `save`, das trotz Limit aufgerufen wird, eine Route, die mit `204` antwortet, ohne etwas zu löschen, ein verschluckter `409`… Das nennt man eine **Mutation**. Ein nützlicher Test muss **fallen**: Wenn alle deine Tests mit dem Bug grün bleiben, gilt die Übung nicht als gelöst, und die Meldung sagt dir, welcher Bug unbemerkt geblieben ist. Ein `expect(true).toBe(true)` oder ein Test, der den Code aufruft, ohne etwas zu prüfen, übersteht keine Mutation.
3. Die Mutationen **schreiben nicht in deinen Code**: Sie umhüllen ihn und ändern sein Verhalten nur im Zielfall (zum Beispiel: „für 10 Stück voller Preis“). Deine Fehlermeldungen, deine Rundung, deine Methodennamen, der Ort deiner Dateien bleiben deine. Der Kurs sagt nicht, wo du `PrixService` oder `transitionner` schreibst: Die Tests suchen sie in ganz `src/` (`transitionner` kann eine exportierte Funktion oder eine Klassenmethode sein).
4. Für die Übungen 6.12 bis 6.16 werden deine Anwendung und deine Konfiguration direkt geprüft: `.env.test` im Test gelesen (und nicht `.env`), `dropSchema` und `synchronize` im Test, die Schutzregel `_test`, ein `TRUNCATE … RESTART IDENTITY` vor jedem Test, `fileParallelism: false`, `coverage.include`/`exclude` und die Schwelle `lines: 80` (die Schwelle muss nicht erreicht werden: Der Kurs lässt dich sie einstellen, nicht überschreiten).

Die Übungen, in denen du absichtlich etwas kaputt machst, um den Fehler zu lesen (6.7, 6.8, 6.10…), hakst du selbst ab. Wenn du das Präfix `v1` aus Übung 6.11 behältst, folgen ihm die Tests von Teil 6; die von Teil 3 bis 5 nicht.

## Teil 7: die Authentifizierung

Die Pakete von Teil 7 sind schon in der `package.json`: `argon2`, `@nestjs/jwt`, `@nestjs/throttler`, `helmet` und die der Bonusübungen (`@nestjs/passport`, `passport`, `passport-jwt`, `@types/passport-jwt`, `@clerk/backend`). `npm install` reicht (npm zeigt eventuell eine Warnung `allow-scripts` für `argon2` an: Das Paket funktioniert trotzdem).

**Was die Tests liefern.** Sie starten deine Anwendung mit ihren eigenen `JWT_SECRET` und `JWT_REFRESH_SECRET` (länger als 32 Zeichen) und mit `THROTTLE_ACTIF=false`. Weil sie diese Secrets kennen, können sie die Signatur deiner Tokens prüfen und selbst Tokens erzeugen (abgelaufen, gefälscht, mit einem anderen Secret signiert), ohne zu warten. Sie registrieren sich und melden sich **über deine Routen** an (`POST /api/auth/inscription`, `POST /api/auth/connexion`), um ein Token zu bekommen, und machen ein Konto per SQL-`UPDATE` zu `vendeur` oder `admin`, wie der Kurs. Sie prüfen in der Datenbank, dass weder das Passwort noch das Refresh-Token im Klartext gespeichert sind (argon2-Hash).

**Die Ratenbegrenzung** ist abgeschaltet (`THROTTLE_ACTIF=false`), außer in den Tests, die sie prüfen: Jeder startet seine eigene Anwendung, also mit neuen Zählern, und prüft den 6. Versuch (oder die 101. Anfrage), ohne das Ende der Minute abzuwarten. Solange dein `skipIf` nicht `process.env.THROTTLE_ACTIF` liest (7.19), antworten deine Authentifizierungsrouten in den anderen Tests mit `429`: Die Meldung weist dich darauf hin.

**Für DEINE Tests** (`npm run test:e2e`) füg deiner `.env.test` ein Test-`JWT_SECRET` und ein Test-`JWT_REFRESH_SECRET` hinzu (nie die aus deiner `.env`) sowie `THROTTLE_ACTIF=false`. Deine Tests werden in Teil 7 nicht bewertet (das war die Aufgabe von Teil 6): Schreib sie trotzdem, der Kurs verlangt sie.

**Was nicht mehr besteht.** Ab Teil 7 können die Tests von Teil 5 und 6, die deine Anwendung starten, auf deinem Code nicht mehr bestehen: Sie starten sie ohne `JWT_SECRET` (das sie jetzt verlangt) und rufen deine Routen ohne Token auf (`401`, sobald der globale Guard aktiv ist, 7.8). Das ist normal: Starte `npm run test:partie-7`. Die Tests von Teil 6, die deine Unit-Tests bewerten (6.1 bis 6.6, 6.15, 6.16), bleiben grün. Auch die Lösung von Teil 7 wird nur von den Tests von Teil 7 geprüft. Ebenso funktioniert der GraphQL-Bonus aus Teil 5 nicht mehr so, wie er ist: Der Guard aus dem Kurs liest die Anfrage mit `switchToHttp()`, das es für eine GraphQL-Anfrage nicht gibt.

**Die Bonusübungen.** Die Passport-Tests (`bonus-passport.spec.ts`) werden übersprungen, solange keine Datei in `src/` `PassportStrategy(...)` aufruft; die Clerk-Tests (`bonus-clerk.spec.ts`), solange keine `@clerk/backend` importiert. Wie im Kurs bauen sie deine Strategie (oder deinen `ClerkGuard`, deine Entity `ProfilClerk` und deinen `ProfilsService`) in ein kleines, isoliertes Testmodul ein. Für Clerk brauchst du kein Konto: Der Test erzeugt ein RSA-Schlüsselpaar, signiert Tokens, die denen von Clerk nachempfunden sind, und gibt deinem Guard den öffentlichen Schlüssel über `CLERK_JWT_KEY`. Das echte Konto (7.26) lässt sich nicht testen: Dafür bräuchte man einen geheimen Schlüssel und echte Sitzungs-Tokens.

## Teil 8: der Lebenszyklus einer Anfrage

Kein Paket zu installieren: Alles kommt von NestJS (und von RxJS, das schon da ist).

**Was die Tests liefern.** Wie in Teil 7: ihre eigenen Secrets (`JWT_SECRET`, `JWT_REFRESH_SECRET`), `THROTTLE_ACTIF=false`, Konten, die über deine Routen registriert und angemeldet und per SQL-`UPDATE` zu `vendeur` oder `admin` gemacht werden. Die Shops, Produkte und Varianten werden direkt mit deinen Entities angelegt; die Bestellungen laufen über `POST /api/commandes`; der Status einer Bestellung (8.7) wird per SQL geändert, wie im Kurs. Das interne Feld aus Übung 8.11 darf heißen, wie du willst: Es ist die Spalte von `Produit`, die zu denen aus Teil 3 bis 7 hinzukommt.

**`{ data }` (8.13).** Sobald dein globaler Interceptor aktiv ist, lesen die Tests von Teil 8 `body.data`; vorher `body`: Sie funktionieren in beiden Fällen. Die Fehler behalten das Format des Filters (8.14).

**Deine Tests werden bewertet**, wie in Teil 6, wenn der Kurs genau sagt, was zu testen ist: die zur Request-ID (8.4) und zum Fehlerformat (8.14), in deinen Dateien `test/**/*.e2e-spec.ts`, die `X-Request-Id` erwähnen; die zu deinem Status-Guard (8.10), zu deinem Interceptor für das interne Feld (8.11) und zu deinem Filter (8.16), in `src/**/*.spec.ts`. Sie müssen bestehen und dann fallen, wenn absichtlich ein Bug in deine Klasse eingebaut wird (eine zweifelhafte ID übernommen, eine Ablehnung ohne den Status in der Meldung, eine nicht dekorierte Route abgelehnt, eine unsinnige ID an die Datenbank geschickt, das interne Feld für alle sichtbar oder aus der ursprünglichen Antwort gelöscht, ein Secret im `500`, ein geloggter `4xx`…). Der Guard und der Interceptor werden auf deinen Routen gefunden (`POST /api/commandes/:id/expedier`, `GET /api/produits` und `GET /api/produits/:id`): Ihr Name und ihre Datei sind frei. Die Variablen, die deine `.env.test` nicht liefert (`JWT_SECRET`…), werden bereitgestellt. Die Tests zur Reihenfolge im Lebenszyklus (8.1 bis 8.3) und zum Log (8.5) werden nicht bewertet: Führ sie selbst aus.

**Was nicht mehr besteht.** Nach Übung 8.13 fallen fast alle Tests von Teil 7 (und die von Teil 5 und 6, die deine Anwendung starten): Sie lesen `body.id` oder `body.accessToken`, die jetzt in `body.data` stehen. Genau darum geht es in der Übung; starte `npm run test:partie-8`. Nach Übung 8.15 ist die Meldung eines `409` nicht mehr die deines Service (`Cette ressource existe déjà`). Die Tests von Teil 6, die deine Unit-Tests bewerten (6.1 bis 6.6, 6.15, 6.16), bleiben grün. Die Lösung von Teil 8 wird nur von den Tests von Teil 8 geprüft; ihre eigenen End-to-End-Tests (in `solutions/partie-8/test/`) wurden an `{ data }` angepasst.

## Teil 9: eine saubere API entwerfen

`@nestjs/swagger` ist schon in der `package.json`: `npm install` reicht.

**Was die Tests liefern.** Wie in Teil 7 und 8: ihre Secrets, über deine Routen angemeldete Konten, Produkte, Verkäufer und Varianten, die mit deinen Entities angelegt werden, Bestellungen über `POST /api/commandes`. Jede Datei startet mit einer leeren Datenbank und legt ihren eigenen Datensatz an (25 Produkte für die Paginierung, eine von Hand erstellte Rangliste für Übung 9.12…): Sie setzen keine Startdaten voraus. Die Dokumentation wird aus dem Dokument gelesen, das deine `configurerSwagger(app)` **zurückgibt** (sonst von `/docs-json`); `main.ts` wird einmal gestartet, um zu prüfen, dass es `/docs` veröffentlicht. Die Versionierung muss in `configurerApp` aktiviert sein (die Tests rufen es auf, wie `main.ts`).

**`{ data }` (8.13) und die Seiten.** Die Lösung von Teil 9 behält den globalen Interceptor aus Übung 8.13: `GET /v2/api/produits` antwortet also mit `{ "data": { "donnees": [...], "meta": {...} } }` und der Cursor mit `{ "data": { "donnees", "curseurSuivant" } }`. Die Tests lesen `body.data`, wenn die Antwort umhüllt ist, sonst `body`: Beides funktioniert. Der Kurs schreibt seine Tests ohne Hülle (`r.body.donnees`): Das ist die Werwolf-Anwendung, die keine Übung 8.13 hat. Die Lösung dokumentiert diese Hülle auch: `ApiPage` beschreibt `{ data: { donnees, meta } }` (die Aufgabe 9.7 verlangt das); die Tests akzeptieren die Dokumentation mit oder ohne `data`. Die Fehler werden nicht umhüllt (Format aus 8.14, dazu `champs` aus 9.13). Ein weiterer Nebeneffekt: Der Interceptor für das interne Feld (8.11) bekommt jetzt eine Seite statt eines Arrays; die Lösung bringt ihm bei, `prixAchat` in `donnees` zu verbergen (der Kurs sagt das nicht, und die Tests von Teil 9 prüfen es nicht).

**Der Preis „in Cent“.** Die Aufgaben 9.2 und 9.10 sprechen von Preisen in Cent, aber der Marktplatz speichert seine Preise seit Teil 5 in Euro (Spalte `numeric`, als Text zurückgegeben: `"30.00"`). Die Lösung behält Euro in der Datenbank und liest `prixMin`/`prixMax` in Cent (`p.prix * 100 >= :prixMin`); die Tests akzeptieren auch Grenzen, die in Euro gelesen werden. Der Typ des Preises in `ProduitReponseDto` wird nicht geprüft.

**Was frei ist.** Die Namen der Felder der Rangliste (9.12): Nur `rang` ist vorgegeben; der Umsatz kann eine Zahl oder ein Text sein, der Verkäufer über seinen Namen oder seine ID angegeben werden; das Kriterium bei Gleichstand ist deins, es muss nur immer dieselbe Reihenfolge ergeben. Die drei Routen mit `@ApiErreurs` (9.14). Die Standardreihenfolge der v2: Der Test auf doppelte Einträge (9.9) nutzt `?tri=id&ordre=desc`, wenn deine Liste nicht schon vom neuesten zum ältesten geht. Der Filter für aktive Produkte wird nur auf `GET /v2/api/produits` geprüft.

**Die Suche** (`?recherche=`, Abschnitt d des Kurses) wird von keiner Übung verlangt: Ihre Tests (`%` und `_` maskiert) werden übersprungen (*skipped*), solange `GET /v2/api/produits` diesen Parameter ablehnt.

**Dein Vertragstest (9.15) wird bewertet**, wie in Teil 6 und 8: Deine Dateien `test/**/*.e2e-spec.ts`, die `toMatchFileSnapshot` aufrufen, werden in einer Kopie deines Projekts gestartet, mit `CI=true` (eine fehlende Referenzdatei lässt den Test fehlschlagen, statt angelegt zu werden). Sie müssen mit der Datei bestehen, die du **committet** hast, und dann fallen, wenn das erste Feld deines `ProduitReponseDto` in der Dokumentation umbenannt wird (die Mutation ändert die Metadaten von `@ApiProperty` der geladenen Klasse, nie deine Datei). Ein Test, der nur einen Teil des Dokuments einfriert (`document.info`), hält nicht stand. Wenn sich dein Dokument absichtlich geändert hat, starte deine End-to-End-Tests mit `-u` neu und committe die Datei.

**Was nicht mehr besteht.** Nichts Neues gegenüber Teil 8: Die Tests von Teil 6 und 7, die nach Übung 8.13 fielen, fallen weiterhin, die anderen bleiben grün. Der Test aus Übung 8.14, der die Schlüssel einer fehlgeschlagenen Validierung vergleicht, akzeptiert das `champs` aus 9.13 (und nur bei einem `400`): `npm run test:partie-8` bleibt auf der Lösung von Teil 9 grün. Die Lösung von Teil 9 wird nur von den Tests von Teil 9 geprüft; ihre eigenen Tests (`solutions/partie-9/test/`, darunter `openapi.snapshot.json`) bestehen ebenfalls.

## Teil 10: Produktivbetrieb

`@nestjs/terminus`, `ioredis` und `yaml` (um deine YAML-Dateien in den Tests zu lesen) sind schon in der `package.json`: `npm install` reicht. Du brauchst **die Datenbank und Redis**: `docker compose up -d` (die `compose.yaml` des Repositorys startet jetzt `db` und `redis`). Sobald deine `compose.yaml` in Übung 10.7 ergänzt ist, liest Compose deine `.env` für `${JWT_SECRET:?…}` und die anderen Pflichtvariablen, sogar für `docker compose up -d db redis`: Behalte sie in deiner `.env`.

**Drei Wege, deine Übungen zu prüfen.**

1. **Deine Anwendung, von den Tests gestartet** wie in Teil 7 bis 9 (ihre Secrets, die Testdatenbank und das Redis der Tests): die Umgebungsvalidierung (direkt aufgerufen), `data-source.ts` ohne `.env` geladen, `RedisThrottlerStorage` auf dem echten Redis, die Zähler, die einen Neustart überleben, `/sante/pret` mit geschlossener Datenbank (`destroy()`, wie im Kurs) und dann mit getrenntem Redis, `trust proxy` (`X-Forwarded-For`), `creerLogger` und die Parameter des Logs.
2. **Deine kompilierte Anwendung**, gestartet wie in Produktion: `nest build` in einer Kopie deines Projekts (dein `dist/` wird nicht angefasst), dann `node dist/main.js` in einem eigenen Prozess, mit `NODE_ENV=production` und **ohne `.env`-Datei**. Die Tests prüfen dort die Startverweigerung (Code `1`, die Meldung, die die Variablen nennt, `NODE_ENV=prod` abgelehnt), `/docs` mit `404`, die JSON-Logs (`params.requeteId`…), `npx typeorm migration:show -d dist/data-source.js` ohne `.env` und das saubere Herunterfahren: Ein `SIGTERM`, das während `GET /api/demo/longue` gesendet wird, muss die Anfrage mit `200` zu Ende laufen lassen. Außerhalb eines Containers schickt sich NestJS das Signal erneut, sobald die Anfragen fertig sind: Der Prozess endet durch dieses `SIGTERM` (oder mit Code `0`), das ist normal. Wenn dein Projekt nicht kompiliert, sagen dir diese Tests das zuerst.
3. **Deine Deployment-Dateien**, gelesen, ohne etwas auszuführen: `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` und `.github/workflows/*.yml`. Die Namen deiner Services sind frei: Die Datenbank ist der Service, dessen Image PostgreSQL ist, Redis der, dessen Image Redis ist, die Migrationen der, dessen Befehl `migration:run` enthält, die API der übrige Service. Beim Workflow ist der „Test-Job“ der, der `npm test` (oder `npm run test:partie-…`) startet.

**Docker, in echt (optional).** `docker.spec.ts` baut dein Image (`docker build`, eine bis drei Minuten), prüft `id` (nicht root), `ls -a` (nur `dist`, `node_modules`, `package.json`), den Code `1` ohne Variablen, `docker image inspect` (nur `NODE_ENV=production`), dass die TypeORM-CLI vorhanden und die NestJS-CLI nicht vorhanden ist, und validiert dann deine Dateien mit `docker compose config` (ohne etwas zu starten). Das Testimage wird am Ende gelöscht, nichts wird gepusht. Diese Tests werden **übersprungen** (*skipped*), wenn `docker info` nicht antwortet, in einer CI (Variablen `CI` oder `GITHUB_ACTIONS`: Auf GitHub laufen sie nie) oder mit `TESTS_DOCKER=0`; `TESTS_DOCKER=1` erzwingt sie.

**Deine Tests werden bewertet**, wie in Teil 6, 8 und 9: dein Test von `validerEnvironnement` (10.1: Umwandlung von `NOMBRE_MAX_PRODUITS`, `DB_HOST` verpflichtend, `NODE_ENV (isIn)`), deine `src/journal.spec.ts` (10.11: Text in Produktion, Parameter oder Kontext verloren, `debug` in Produktion geschrieben, JSON in der Entwicklung), deine End-to-End-Dateien, die `/sante/pret` erwähnen (10.10: bereit immer mit `200`, `503` ohne den Bericht, Lebendcheck, der die Datenbank prüft, `X-Request-Id` auf `/sante/pret`), und die, die `X-Forwarded-For` erwähnen (10.15: `trust proxy` abgeschaltet). Deine Missbrauchs-Datei (jede End-to-End-Datei, die `THROTTLE_ACTIF = 'true'` schreibt) wird **zweimal hintereinander** gestartet: Ohne `flushdb()` vor jedem Test schlägt der zweite Durchlauf fehl (10.8). `REDIS_HOST` und `REDIS_PORT` sind vorgegeben (wie `DB_*`); der Rest kommt aus deiner `.env.test` oder wird bereitgestellt, wenn er dort fehlt.

**Redis wird geleert.** Wie das `beforeEach` des Kurses leeren die Tests, die die Begrenzung wieder aktivieren, das Redis der Tests (`FLUSHDB`): Bewahr dort nichts Wichtiges auf. Der Missbrauchstest von Teil 7 leert es auch, wenn es antwortet (sonst lagen die Zähler noch im Speicher).

**Was du selbst machen musst.** `reflect-metadata` entfernen und den Fehler notieren (10.1); die Version ohne `@IsIn` und `curl -i` (10.2); der Fehler `ENOENT` vor der Korrektur (10.3); `docker build`, die Größen aus `docker images` und die naive Version (10.4); `CACHED`, die Zeiten und die Größe des Kontexts (10.5); `Dockerfile.fuite`, `docker history`, `docker rmi` und `npm run migration:run` im Image (10.6); alles, was mit `docker compose` gestartet wird: `ps`, `\dt`, `No migrations are pending` (10.7), der `429` nach `docker compose restart api` (10.8), die drei Ausfälle und die Zeitabweichung (10.9), der Zustand `healthy`/`unhealthy` (10.10), `docker compose logs api | grep` (10.11), `docker compose stop`, `-t 2` und die Exit-Codes (10.12); die Korrektur des Tests aus Übung 8.5 (10.11, nicht bewertet); der Push, der Tab Actions, actionlint und die fehlerhafte Migration (10.13); der Tab Packages, `docker pull`, `id` und der Pull Request (10.14); `pull`/`up -d` von `compose.prod.yaml` und `curl http://127.0.0.1:3000/sante/pret` (10.15).

**Die CI deines Forks.** Der Workflow des Repositorys startet jetzt in seinen beiden Jobs ein Redis (`REDIS_HOST: localhost`). In Übung 10.13 fügst du dort `npm run build` und die Migrationen vor den Tests hinzu. In Übung 10.14 hängt dein Job `image` vom Test-Job ab (`needs`): Aber `npm test` startet **alle** Teile, auch die, die auf deinem fertigen Code nicht mehr bestehen können, und der Job `exercices` hat `continue-on-error: true`. Die Lösung von Teil 10 startet deshalb in diesem Job `npm run test:partie-10`, ohne `continue-on-error`, damit `needs` einen Sinn hat. Sie fügt auch die Migration von `ProfilClerk` hinzu (Bonus 7.25), die `migration:generate --check` verlangt: Die End-to-End-Tests legten die Tabelle mit `synchronize` an, keine Migration hatte sie je angelegt.

**Was nicht mehr besteht.** Nichts Neues für Teil 8 und 9: Ihre Tests bestehen auf der Lösung von Teil 10. Die von Teil 3 bis 7, die schon auf der Lösung von Teil 9 fielen, fallen weiterhin, und nur sie. Die Lösung von Teil 10 wird nur von den Tests von Teil 10 geprüft; ihre eigenen Tests (`solutions/partie-10/test/`, darunter die Referenzdatei des Vertrags, aktualisiert mit `/sante/pret` und `/api/demo/longue`) bestehen ebenfalls.

## Teil 11: Zum Vertiefen

Die Pakete von Teil 11 sind schon in der `package.json`: `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io-client` (für die Tests), `@nestjs/bullmq`, `bullmq`, `@socket.io/redis-adapter` und, für den Bonus e, `stripe`. `npm install` reicht (npm zeigt eventuell eine Warnung `allow-scripts` für `msgpackr-extract` an, einen optionalen Beschleuniger von BullMQ: Ohne ihn funktioniert BullMQ trotzdem). Du brauchst **die Datenbank und Redis** (`docker compose up -d`), wie in Teil 10.

**Was die Tests liefern.** Wie seit Teil 7: ihre Secrets, über deine Routen registrierte und angemeldete Konten, per SQL zu `vendeur` oder `admin` gemacht, Shops, Produkte und Varianten, die mit deinen Entities angelegt werden, Bestellungen über `POST /api/commandes` (mit dem Token des Käufers). Dazu: `DELAI_PAIEMENT_MS=3600000` (keine Bestellung läuft während eines Tests ab, außer in denen, die 200 ms, 5 s oder 0 festlegen) und `WEBHOOK_SECRET`, das Secret, mit dem sie ihre Zustellungen signieren. Deine Anwendung wird mit `rawBody: true` erstellt, so wie der Kurs es die Tests wiederholen lässt (11.13), und lauscht dann auf einem **freien Port**: Echte `socket.io-client`-Clients verbinden sich dort per WebSocket, mit `io(url, { auth: { jeton } })` (das Token steht auch in `auth.token` und im Header `Authorization`, falls du es dort liest). Dein Gateway muss sich also auf dem Server der API einrichten (`@WebSocketGateway()` ohne Portnummer; ein `namespace` ist erlaubt), und `RedisIoAdapter` muss in `configurerApp` angeschlossen werden (11.9), wo die Tests ihn finden.

**Warten auf Ereignisse, nie zufällige Verzögerungen.** Ein erwartetes Ereignis hat 3 bis 5 Sekunden, um anzukommen; danach sagt die Meldung, welches fehlt und warum. Um zu prüfen, dass ein Client **nichts** bekommt, lässt der Test deinen Server eine letzte Nachricht an diesen Client schicken und wartet, bis sie ankommt: Da socket.io in Reihenfolge zustellt, ist alles, was dein Code vorher gesendet hat, schon da (das ist der Hin- und Rückweg aus dem Kurs, auf der Serverseite gemacht). Die Jobs werden in Redis abgewartet (`QueueEvents`), egal welcher Worker oder welche Instanz sie verarbeitet. Deine Queues werden in deiner Anwendung gefunden, **egal wie sie heißen**, und vor jedem Test geleert (`obliterate`): Bewahr dort nichts auf. Um ein Ablaufen auszuführen, ohne eine Stunde zu warten, zieht der Test den Job vor (`job.promote()`).

**Der Neustart (11.9).** Im Test leert deine Anwendung die Datenbank bei jedem Start (`dropSchema`, 6.12): Die Bestellung des Ablaufs würde mit ihr verschwinden, und der Job würde `'ignoré'` zurückgeben. Der Test legt deshalb die Bestellung und ihren Käufer wieder in die Datenbank, so wie sie waren, nach dem Start der neuen Anwendung und vor dem Zeitpunkt des Jobs. Vorher prüft er, bei gestoppter Anwendung, dass der Job noch in Redis wartet. Für die zwei Instanzen laufen beide Anwendungen im selben Prozess; der Worker der ersten wird pausiert (`worker.pause()`).

**Was frei ist.** Die Form von `produit` in `commande:creee` (der Name, die ID oder ein Objekt, das eins von beiden enthält); die Elemente der Bestätigung aus Übung 11.6 (`commandeId` oder `id`, und ihre `lignes`); die Namen deiner Queues und deiner Dateien; der Name der Relation `Commande` → `Compte` (11.5); das Feld, das den Grund eines fehlgeschlagenen Imports enthält (11.11: Der Test sucht `job.failedReason` in der Antwort); die Antwort auf eine unbekannte Bestellung (11.15: ein `200` oder ein `4xx`, nie ein `500`). Die HTTP-Antworten dürfen umhüllt sein (`{ data }`, 8.13) oder nicht.

**Die Bonusübungen.** Die Tests der Job-Queues (`bonus-imports.spec.ts`) werden übersprungen (*skipped*), solange keine Route in `src/` `imports` enthält; die der Webhooks (`bonus-webhooks.spec.ts`), solange keine Datei `stripe` importiert. Um **einen** Schreibvorgang fehlschlagen zu lassen (das dritte Produkt in Übung 11.11, die Zahlung in Übung 11.15), baut der Test einen Fehler in PostgreSQL selbst ein (einen Trigger, der danach entfernt wird): Dein Code wird nicht angefasst, egal wie er schreibt (Repository, Transaktion, `vi.spyOn` aus dem Kurs). Kein Stripe-Konto: Die Zustellungen werden vom Test mit `generateTestHeaderString` signiert, darunter eine mit Leerzeichen geschriebene (nur der **rohe** Body hat die richtige Signatur). `main.ts` wird einmal gestartet, um sein `rawBody: true` zu prüfen.

**Was du selbst machen musst.** Die typisierten Interfaces (11.1: Zur Laufzeit lässt sich nichts prüfen); der Versuch ohne Filter, der Fehler des Tests und der Inhalt des Ereignisses `exception` (11.2); die Zeile `getType() !== 'http'` entfernen, dann die Option `cors`, und notieren, was passiert (11.3); die Filterung der Zeilen entfernen und **deinen** Test fallen sehen (11.5); die ID `expiration:12` und ihr Fehler (11.7); was `file.remove(…)` für eine unbekannte ID antwortet, und warum `getJob` (11.8); der Fehler deines Tests ohne Adapter (11.9); dein Satz zu `removeOnComplete` (11.12); die Meldung ohne `rawBody`, der Status der zweiten Zustellung ohne Deduplizierung (11.13, 11.14); dein Satz zur unbekannten Bestellung (11.15). **Deine eigenen Tests** (der Kurs verlangt sie in jeder Übung) werden in diesem Teil nicht bewertet: Schreib sie trotzdem, die der Lösung (`solutions/partie-11/test/`) können dich inspirieren.

**Der globale Guard.** Die Korrektur aus Abschnitt a (`if (contexte.getType() !== 'http') return true;` am Anfang deines `AuthGuard`) ist unverzichtbar: Ohne sie stürzt jedes Ereignis des Gateways im Guard ab. Sie hat einen Nebeneffekt, den du kennen solltest: Eine GraphQL-Anfrage (Bonus aus Teil 5) ist auch nicht `http` (`getType()` ist `'graphql'`); sie passiert den Guard jetzt **ohne Token**. Die Lösung behält dieses Verhalten aus dem Kurs; wenn du den GraphQL-Bonus behältst, behandle diesen Kontext gesondert.

**Was nicht mehr besteht.** Nichts Neues: Auf der Lösung von Teil 11 bestehen die Tests von Teil 8, 9 und 10 alle, und die von Teil 3 bis 7, die schon auf der Lösung von Teil 10 fielen, fallen weiterhin, und nur sie. Drei Fallen für deinen Code:

- Wenn deine Umgebungsvalidierung `DELAI_PAIEMENT_MS` oder `WEBHOOK_SECRET` **verlangt**, fallen die Tests aus Übung 10.1, die sie mit einer vollständigen Umgebung… aus Teil 10 aufrufen. Gib der Verzögerung einen Standardwert und lies das Secret mit `getOrThrow` in dem Moment, in dem du es brauchst, wie der Kurs (die anderen Tests liefern beide Variablen);
- `configurerApp` liest jetzt die Konfiguration (die Adresse von Redis, für `RedisIoAdapter`): Ein End-to-End-Test, der ein kleines Modul ohne `ConfigModule` baut (die `test/prix.e2e-spec.ts` aus Teil 6), kann es nicht mehr aufrufen. Füg diesem Modul `ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })` hinzu, wie die Lösung;
- der Adapter aus dem Kurs schließt seine Redis-Verbindungen mit `quit()`, auch wenn sie sich noch öffnen (eine Anwendung, die direkt nach dem Start gestoppt wird, was viele Tests tun): Die wartenden Abonnements werden abgelehnt (`Unhandled Rejection: Connection is closed.`), und Vitest rechnet diese Fehler deinen Tests an, auch denen, die Teil 9 und 10 bewerten. Die Lösung wartet, bis jede Verbindung fertig geöffnet ist, bevor sie sie schließt (`redis-io.adapter.ts`); die Tests von Teil 11 wiederum warten, bis der Adapter bereit ist, bevor sie weitermachen.

Die Lösung von Teil 11 wird nur von den Tests von Teil 11 geprüft, und ihr Workflow startet `npm run test:partie-11`. Ihre eigenen Tests (`solutions/partie-11/test/`) bestehen ebenfalls: Die Referenzdatei des Vertrags wurde mit den Import-Routen aktualisiert (der Webhook, den der Anbieter aufruft, wird mit `@ApiExcludeController()` aus der Dokumentation ausgeschlossen). Zwei Abweichungen vom Code des Kurses, im Kommentar vermerkt: `marquerPayee(id, base?)` akzeptiert den Manager der Webhook-Transaktion (11.14), damit die Zahlung und die Notiz des Ereignisses gemeinsam zurückgerollt werden; und das Schließen des Adapters, siehe oben. In ihren Tests wird `DELAI_PAIEMENT_MS` einmal gelesen, beim Laden von `AppModule`: Die Timer-Tests ziehen die Jobs deshalb mit `job.promote()` vor, statt die Verzögerung zu ändern.

Die anderen Teile kommen, während der Kurs weitergeschrieben wird.
