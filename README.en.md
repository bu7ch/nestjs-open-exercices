# NestJS Open · exercises

[Français](README.md) · **English** · [Español](README.es.md) · [Deutsch](README.de.md) · [한국어](README.ko.md) · [简体中文](README.zh.md)

The exercise repository of the [NestJS Open](https://github.com/bu7ch/nestjs-open) course. This is where you write your exercises, from the small files of parts 1 and 2 to your **marketplace** from part 3 onwards; tests tell you whether each exercise passes.

## Getting started

1. **Fork** this repository (the *Fork* button on GitHub), then clone your fork.
2. Install and start:

   ```bash
   npm install
   npm run start:dev
   ```

3. Do the exercises of a part of the course: in `partie-1/` and `partie-2/` for the first two (`partie` means "part"), in `src/` after that.
4. Check them:

   ```bash
   npm run test:partie-1   # the exercises of part 1 (in partie-1/)
   npm run test:partie-2   # the exercises of part 2 (in partie-2/; port 3000 must be free)
   npm run test:partie-3   # the exercises of part 3
   npm run test:partie-4   # the exercises of part 4
   npm run test:partie-5   # the exercises of part 5 (database running)
   npm run test:partie-6   # the exercises of part 6 (your own tests, database running)
   npm run test:partie-7   # the exercises of part 7 (authentication, database running)
   npm run test:partie-8   # the exercises of part 8 (lifecycle of a request, database running)
   npm run test:partie-9   # the exercises of part 9 (designing a clean API, database running)
   npm run test:partie-10  # the exercises of part 10 (going to production, database AND Redis running)
   npm run test:partie-11  # the exercises of part 11 (real time, job queues, webhooks; database AND Redis)
   npm test                # all parts
   ```

   Or a single exercise at a time, by its number:

   ```bash
   npm run exo 5.7
   ```

   If no test checks the exercise, the command tells you so, and lists the exercises that are checked.

A failing test tells you **which exercise** it checks (`3.6 · …`) and often what is missing. At first, everything is red: that's normal.

On every `push`, GitHub Actions runs the same tests on your fork (*Actions* tab). The `exercices` job is optional: it can stay red until you are done.

## Starting at another part

Each part builds on the previous one. If you are stuck, or if you already know the first parts, you can start from the solution of the part before:

```bash
npm run reprendre 6    # starts part 6, with the solution of part 5
```

- `src/` and `test/` are **replaced entirely**. The other files of the solution (`Dockerfile`, `compose.yaml`…) are copied over yours.
- The command refuses to start if you have work not saved in Git (`git commit`): that way, your old code can always be recovered.
- It downloads the solution: you need Internet access. It touches neither your `.env`, nor your database, nor `bonus-nba/`. It shows the variables missing from your `.env`, and the command that creates the tables.
- If your database already contains the tables of an earlier attempt, the migration fails. `docker compose down -v` erases the database **and all its data**, then `docker compose up -d` creates an empty one.

## What the tests check (and don't check)

- They check **behavior** (URLs, status codes, returned data, validation messages) and a few structural choices required by the course (`ProduitsModule`, `ProduitsService`…, at the locations that `npx nest g` generates).
- From part 4 onwards, they start your application **for real**, by running your `main.ts` (with its `ValidationPipe` and its `ConfigService`), or your `configurerApp` once you've written it in part 6.
- They **never read your `.env`**: each test provides its own variables (`PORT`, `NOMBRE_MAX_PRODUITS`, `DB_*`, `JWT_SECRET`, `REDIS_*`…). Keep your `.env` for `npm run start:dev`.
- In part 9, if it exists, your `src/configurer-swagger.ts` is called after `configurerApp`, **before** `app.init()` (as in the course).
- They don't check the "manual" exercises: installing, changing the port, breaking an injection on purpose to read the error. You tick those yourself on the site.
- They don't grade the style of your code.

## Database (from part 5 onwards)

The repository provides a `compose.yaml`: a PostgreSQL 16 with the user, the password and the `marketplace` database (the one in your `.env`, for `npm run start:dev`, migrations and `npm run seed`), plus a second database, **`marketplace_test`**, reserved for the tests and created on first start by `docker/initdb/`.

```bash
docker compose up -d      # or: podman compose up -d
```

It's the file the course has you write in 5.1 (under the name `docker-compose.yml`): read it, but don't create a second one, Docker would pick `compose.yaml` first. If your volume existed before `docker/initdb/` was added (then the test database isn't created), create it by hand:

```bash
docker compose exec db psql -U marketplace -d marketplace -c 'CREATE DATABASE marketplace_test;'
```

From part 10 onwards, the same `compose.yaml` also starts **Redis** (`redis:7-alpine`, port 6379): the part 10 tests connect to it with `REDIS_HOST=localhost` and `REDIS_PORT=6379` (set in `vitest.config.ts`, can be overridden: `REDIS_PORT=56379 npm test`). If your database container is already running, `docker compose up -d redis` is enough.

The tests connect with `DB_HOST=localhost`, `DB_PORT=5432`, `DB_USER=marketplace`, `DB_PASSWORD=marketplace` and `DB_NAME=marketplace_test` (set in `vitest.config.ts`, can be overridden: `DB_PORT=55432 npm test`). They **refuse any database whose name doesn't end with `_test`**: they delete its tables. Each test file starts again from new, empty tables, recreated from your entities; migrations (5.14 to 5.16) are tested separately, by running them on an emptied database. If PostgreSQL doesn't answer, the message tells you to run `docker compose up -d`.

Once your application is connected to the database (part 5), the tests of parts 3 and 4 can no longer pass on your code: they expect products in memory right from startup, and a synchronous `categories()` method. That's normal: run `npm run test:partie-5`, not `npm test`. The same goes for the solutions: each one is checked only by the tests of its own part.

Likewise, after part 6 (section d), four part 5 tests no longer pass on your code, and that's on purpose: in tests, your application empties the database on every start (`dropSchema`) and creates it with `synchronize` (5.14 expects `synchronize: false`, and three tests restart the application expecting to find their data again).

## The solutions

The solutions aren't in this branch, so that you don't stumble on them by accident: they are in the `solutions` branch of the course repository. To read the one for a part, **after** you've tried:

```bash
npm run solution 5     # copies it into solutions/partie-5/, without touching your code
```

The `solutions/` folder is ignored by Git: you can delete it whenever you want. `solutions/partie-N/src` contains the solution of part N (`solutions/partie-1/partie-1` and `solutions/partie-2/partie-2` for the first two). It serves two purposes: proving that the exercises can be done (GitHub Actions checks that each solution passes its tests), and helping you out **after** you've tried. Each solution is a full copy of `src/`: the solution of part 4 builds on the one of part 3. From part 6 onwards, it also contains what you write outside `src/`: `test/`, `.env.test`, `vitest.config.unit.ts` and `vitest.config.e2e.ts`; in part 10, `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` and `.github/workflows/ci.yml`. Since part 8, the solution's test variables are in `vitest.config.e2e.ts` (and not in a `.env.test`).

```bash
npm run verifier:solutions      # all the solutions
npm run verifier:solutions 3    # only part 3
```

## Parts covered

| Part | Exercises checked by tests | Bonus exercises checked | To check yourself |
|---|---|---|---|
| 1 · JavaScript and TypeScript | 1.1 to 1.5 (`decrire`, `ajouterJoueur` and `main.mjs`, `compterVotes`, `attendre`, `attendreEnParallele`), 1.6 and 1.7 (`chargerJoueur`, `chargerJoueurPromesse`, `chargerJoueurAvecRepli`), 1.8 to 1.11 (`types.ts` compiles, `phaseSuivante('matin')` rejected), 1.12 to 1.14 (`Joueur`, `@Journal()`, `@Horodate()`) | — | the output of `main.mjs` (1.2) and of the `.then()` (1.4) |
| 2 · Node.js and a first server | 2.1 to 2.4 (`partie-2/serveur.mjs`, run as is), 2.5 and 2.7 (`package.json`: `type`, `start`, `dev`), 2.8 to 2.14 (`partie-2/projet/serveur.js`: Express routes, filter, log, `x-pseudo`, 404) | — | 2.6 (the questions), the restart of `npm run dev` (2.7) |
| 3 · Your first NestJS server | 3.4 to 3.11 (products, categories, modules, services) | — | 3.1 to 3.3, 3.12 |
| 4 · Validating data | 4.1, 4.2, 4.4 to 4.13 (DTO, class-validator, pipes, `.env` and `ConfigService`) | 4.14 to 4.16 (Joi, Zod), 4.17 to 4.22 (NBA project) | 4.3; the exact message of 4.13; `z.infer` (4.15) and plugging the Zod pipe into the route (4.16) |
| 5 · Database | 5.1 (TypeORM connection), 5.3 to 5.18 (entities, repository, relations, cascade, `409`, migrations, test data) | 5.22 to 5.24 (GraphQL) | 5.1 (Docker/Podman, `.env`), 5.2; the `\dt`/`\d`/`psql` observations; the SQL error of 5.13 (`varianteId` 999); the `migration:*` and `seed` scripts of `package.json`, `migration:show` and the `synchronize` experiment of 5.16; the second field of the `@InputType` (5.24); 5.19 to 5.21 (Prisma) |
| 6 · Testing your API | 6.1 to 6.6, 6.9, 6.11 to 6.16 (your unit tests, test doubles, e2e, test database, coverage: see below) | — | 6.7, 6.8, 6.10 (break on purpose and note the error); "watch them fail" (6.1, 6.3); the `curl` and the `v1` prefix of 6.11; `\dt` and `DB_NAME=marketplace npm run test:e2e` (6.12); "note which test fails" and the five runs (6.14); the percentages and the HTML report (6.15); the lazy test and the threshold set to 100 (6.16) |
| 7 · Authentication | 7.2 (`Compte` entity, migration), 7.4 to 7.6 (sign-up, argon2, `409`, login, JWT, `Identifiants invalides`, fake hash), 7.8 to 7.10 (global guard, `@Public()`, rejected tokens, `GET /api/auth/moi`), 7.12 to 7.14 (roles, guard order, product ownership), 7.15 to 7.17 (refresh token, rotation, reuse, logout, `jwtid`), 7.18 to 7.20 (throttler, `THROTTLE_ACTIF`, helmet, CORS) | 7.21, 7.22 (Passport), 7.25 (Clerk, with keys made by the test) | 7.1, 7.3, 7.7 (scripts outside the application); `\d comptes` (7.2), decoding by hand (7.5), the timing measurements (7.6); **your own tests** (unit test of 7.4, e2e of 7.10, 7.12, 7.16, 7.18, 7.20) and adapting the ones from part 6 (7.8); break on purpose and note: 7.11, 7.13, 7.17, the count of 7.19; the two sessions of 7.17; `curl -i` (7.20); 7.23, 7.24, 7.26 |
| 8 · The lifecycle of a request | 8.4 (`RequeteIdMiddleware`, `X-Request-Id`), 8.6 (`/sante` excluded, `X-Serveur`), 8.7 (order status, migration, `@StatutRequis`, `POST /api/commandes/:id/expedier`), 8.8 (`GET /api/vendeurs/:vendeurId/commandes` reserved for the owner and the admin), 8.9 (the absurd ID gets a `400`), 8.11 (internal field hidden), 8.12 (`DelaiMaximalInterceptor`), 8.13 (`{ data }`), 8.14 to 8.16 (`ToutesExceptionsFilter`, `409` from SQL codes, silent `500`); **your tests** of 8.4, 8.10, 8.11, 8.14 and 8.16, judged by mutation | — | 8.1 to 8.3 (your tests of the lifecycle order); 8.5 (the log, and the twenty or so runs); "break on purpose" of 8.9; the demo route of 8.12 and what it implies; the tests that fail at 8.13; the changed message of 8.15; forgetting `vi.restoreAllMocks()` in 8.16; the *functional* middleware of 8.6 (only the header is checked) |
| 9 · Designing a clean API | 9.1 (`configurerSwagger`: title, description, `addBearerAuth`, routes, `/docs` and `/docs-json` without a token, call in `main.ts`), 9.2 (`ProduitReponseDto` described, `@ApiOkResponse`, `@ApiTags`, `@ApiBearerAuth` except on `@Public()` routes), 9.4 to 9.6 (`VERSION_NEUTRAL`, `/v2`, `/v1` as `404`, `Deprecation`/`Sunset`, `deprecated`, the detail in both worlds), 9.7 to 9.9 (pagination, bounds, `meta`, `@Type`, `ApiExtraModels`, cursor, duplicate across pages after an insert), 9.10 and 9.11 (filters, filtered total, `prixMin`/`prixMax`, active products, sorting with an allowlist, tie-breaking), 9.12 (seller ranking by aggregation), 9.13 (`champs`), 9.14 (`ErreurDto`, `ApiErreurs`, no dangling reference); **your test** of the frozen contract (9.15), judged by mutation | search with `%` and `_` escaped (section d, not required by the exercises) | Authorize and trying it out in `/docs` (9.1); the empty schema without `@ApiProperty` (9.2); 9.3 (your tests of the document, the call after `app.init()`, the `NODE_ENV` policy); **your tests** of 9.4 to 9.14; "note the message" and `/docs-json` without `ApiExtraModels` (9.8, 9.14); the throwaway branch `id DESC, (SELECT 1/0)` and the test without the tie-breaking `if` (9.11); `-u`, the diff and your sentence about the breaking change (9.15) |
| 10 · Going to production | 10.1 (validation of the whole environment, one-line message), 10.2 (refusal to start, exit code 1; `/docs` as `404` in production), 10.3 (`data-source.ts` and `migration:show` without `.env`), 10.4 to 10.6 (multi-stage Dockerfile, non-root `USER`, `CMD` on `node`, `.dockerignore`, layer order, no secret in `ENV`/`ARG`), 10.7 (`compose.yaml`: services, healthchecks, `depends_on` and conditions, variables), 10.8 (Redis validation, `RedisThrottlerStorage`, counters that survive a restart), 10.10 (`/sante` and `/sante/pret`, 503 with the database or Redis down, `@SkipThrottle`, `sante{/*reste}` exclusion), 10.11 (`creerLogger`, middleware parameters, JSON logs of the compiled application), 10.12 (`GET /api/demo/longue`, `SIGTERM` that lets the request finish, `stop_grace_period`), 10.13 and 10.14 (the workflow: services, build, migrations, `image` job, GHCR), 10.15 (`compose.prod.yaml`, `trust proxy`); **your tests** of 10.1, 10.10, 10.11 and 10.15 judged by mutation, your abuse test file run twice (10.8) | — | see the "Part 10" section: the measurements (sizes, times, `CACHED`, context), `Dockerfile.fuite` and `docker history`, everything run with `docker compose` (10.7 to 10.12), 10.9, the push, the Actions tab, actionlint and the faulty migration (10.13), GHCR (10.14), running `compose.prod.yaml` (10.15) |
| 11 · Going further | 11.1 (`vendeur:suivre`, room `vendeur:<id>`, acknowledgment `{ ok: true }`, `commande:creee` only to the seller concerned), 11.2 (DTO, `ErreursWsFilter`: validation errors and unknown seller in the acknowledgment), 11.3 (the global guard lets gateways through; the gateway's `cors`, `mechant.example` rejected), 11.4 (`Jeton manquant`, `Jeton invalide ou expiré`, owner or admin, nothing for the others), 11.5 (each their own lines, `Commande` → buyer filled from the token and its migration, room `compte:<id>`, `commande:statut` to the buyer only), 11.6 (catch-up in the acknowledgment, `disconnect()`/`connect()` and a real disconnection), 11.7 (delayed job `expiration` / `expiration-<id>` with the delay `DELAI_PAIEMENT_MS`, `annulee` and `ignoré`, `commande:statut`, for real at 200 ms), 11.8 (`marquerPayee`: `payee`, job removed from Redis), 11.9 (the job survives a restart; two instances and `RedisIoAdapter`) | 11.10 to 11.12 (CSV import: `202`, `GET /api/imports/:id`, retries without duplicates, backoff, `UnrecoverableError`, `jobId` from a hash), 11.13 to 11.15 (signed webhook: raw body, `rawBody` in `main.ts`, `400` for wrong, missing or old signatures or a modified body, duplicate, simultaneous deliveries, outage then replay, unknown order) | see the "Part 11" section: the typed interfaces (11.1), the "break on purpose" experiments and what you note there (11.2, 11.3, 11.7, 11.8, 11.9, 11.13, 11.14), **your own tests** (not judged), the sentences to write (11.12, 11.15) |

For parts 1 and 2, write each exercise in the file given by its instructions, under `partie-1/` or `partie-2/`, and **export** what they ask for: the tests import it. The part 2 tests start your server with `node`, like you do, on port 3000: stop your own server before running them. Express is already installed at the root; your `npm install express` in `partie-2/projet/` (2.8) does no harm.

For part 4, `class-validator`, `class-transformer`, `@nestjs/config`, `joi` and `zod` are already in the `package.json`: `npm install` is enough.

The **NBA bonus project** (4.17 to 4.22) is a separate project: write it in the `bonus-nba/src/` folder (with its own `main.ts` and its `app.module.ts`, `equipes/`, `joueurs/`…), not in `src/`. It shares the repository's dependencies (and the `.env` at the root: add `NOMBRE_MAX_JOUEURS` to it); start it with `npm run start:nba`, test it with `npm run test:partie-4`.

The Joi and Zod bonus exercises check the behavior, not the library: 4.14 also passes with your validation from 4.13. 4.16 tests your `ZodValidationPipe` on its own: plugged into `POST /api/produits`, it would replace the rules of 4.5 to 4.7 (variants, extra fields), which the rest of the course keeps.

For part 5, `@nestjs/typeorm`, `typeorm` and `pg` are already in the `package.json`, along with the packages of the GraphQL bonus (`@nestjs/graphql`, `@nestjs/apollo`, `@apollo/server`, `graphql`, `@as-integrations/express5`): `npm install` is enough. Write your migrations in `src/migrations/` (the path given by the course): the tests run them from there. The `src/seed.ts` script is run by the tests on the test database (never on `marketplace`).

The **GraphQL bonus** (5.22 to 5.24) is done in the marketplace, next to the REST API. Its tests (`bonus-graphql.spec.ts`) are **ignored** (*skipped*) as long as no file in `src/` calls `GraphQLModule.forRoot(...)`: without the bonus, `npm run test:partie-5` stays green. The **Prisma bonus** (5.19 to 5.21) isn't tested: the course does it in a separate NestJS project, with its own database, a generated client (`prisma generate`) and the `prisma migrate dev` CLI. None of that belongs in this repository.

## Part 6: your tests, judged by tests

In part 6, **you** write the tests. So the repository's tests check your tests. They look at neither their shape nor their names: they run them.

**The course commands.** Here, `npm test` runs the repository's tests (all parts). For YOUR tests, use:

| The course says | Here, type | What it runs |
|---|---|---|
| `npm test` | `npm run test:unit` | your unit tests, `src/**/*.spec.ts` (config: `vitest.config.unit.ts`) |
| `npm run test:watch` | `npm run test:unit:watch` | the same ones, rerun on every save |
| `npm run test:e2e` | `npm run test:e2e` | your end-to-end tests, `test/**/*.e2e-spec.ts` (config: `vitest.config.e2e.ts`) |
| `npm run test:cov` | `npm run test:cov` | your unit tests, with coverage |

The two configuration files are those of a project generated by `nest new`, with one difference: `include` is limited to `src/` and `test/` (the course writes `**/*.spec.ts`, which here would pick up the repository's tests and those of the solutions). Where the course modifies `vitest.config.ts` (6.15, 6.16), modify `vitest.config.unit.ts`.

**How your tests are judged** (`npm run test:partie-6`):

1. Your project is **copied into a temporary folder** (your repository is never modified), and your tests are run there with Vitest. They must all pass. During your **unit** tests, the database can't be reached: they must not need it (6.6: test doubles). Your **e2e** tests target the repository's test database (the `DB_*` variables are imposed); the rest (`NOMBRE_MAX_PRODUITS`…) must come from your `.env.test`, which you must therefore commit (it contains no secret).
2. Then they are rerun several times, each time with **a bug introduced on purpose** in your code: a price tier shifted by one unit, a total that is no longer rounded, a quantity of 0 accepted, a `livree → annulee` transition allowed, a `save` called despite the limit, a route that answers `204` without deleting anything, a hidden `409`… This is called a **mutation**. A useful test must **fail**: if all your tests stay green with the bug, the exercise isn't validated, and the message tells you which bug went unnoticed. An `expect(true).toBe(true)`, or a test that calls the code without checking anything, survives no mutation.
3. Mutations **don't write into your code**: they wrap it, and only change its behavior in the targeted case (for example: "for 10 units, full price"). Your error messages, your rounding, your method names, the location of your files stay yours. The course doesn't say where to write `PrixService` or `transitionner`: the tests look for them in all of `src/` (`transitionner` can be an exported function or a class method).
4. For 6.12 to 6.16, your application and your configuration are checked directly: `.env.test` read in tests (and not `.env`), `dropSchema` and `synchronize` in tests, the `_test` safeguard, a `TRUNCATE … RESTART IDENTITY` before each test, `fileParallelism: false`, `coverage.include`/`exclude` and the `lines: 80` threshold (the threshold doesn't have to be reached: the course has you set it, not exceed it).

The exercises where you break something on purpose to read the error (6.7, 6.8, 6.10…) are still yours to tick. If you keep the `v1` prefix of 6.11, the part 6 tests follow it; those of parts 3 to 5 don't.

## Part 7: authentication

The part 7 packages are already in the `package.json`: `argon2`, `@nestjs/jwt`, `@nestjs/throttler`, `helmet`, and those of the bonus exercises (`@nestjs/passport`, `passport`, `passport-jwt`, `@types/passport-jwt`, `@clerk/backend`). `npm install` is enough (npm may show an `allow-scripts` warning for `argon2`: the package works anyway).

**What the tests provide.** They start your application with their own `JWT_SECRET` and `JWT_REFRESH_SECRET` (longer than 32 characters), and with `THROTTLE_ACTIF=false`. Knowing these secrets lets them check the signature of your tokens, and make some (expired, forged, signed with another secret) without waiting. They sign up and log in **through your routes** (`POST /api/auth/inscription`, `POST /api/auth/connexion`) to get a token, and turn an account into `vendeur` or `admin` with an SQL `UPDATE`, like the course. They check in the database that neither the password nor the refresh token is stored in plain text (argon2 hash).

**Rate limiting** is turned off (`THROTTLE_ACTIF=false`), except in the tests that check it: each one starts its own application, so fresh counters, and checks the 6th attempt (or the 101st request) without waiting for the minute to end. As long as your `skipIf` doesn't read `process.env.THROTTLE_ACTIF` (7.19), your authentication routes answer `429` in the other tests: the message points this out.

**For YOUR tests** (`npm run test:e2e`), add to your `.env.test` a test `JWT_SECRET` and `JWT_REFRESH_SECRET` (never the ones from your `.env`), and `THROTTLE_ACTIF=false`. Your tests aren't judged in part 7 (that was the job of part 6): write them anyway, the course asks for them.

**What no longer passes.** From part 7 onwards, the part 5 and 6 tests that start your application can no longer pass on your code: they start it without `JWT_SECRET` (which it now refuses), and call your routes without a token (`401` once the global guard is in place, 7.8). That's normal: run `npm run test:partie-7`. The part 6 tests that judge your unit tests (6.1 to 6.6, 6.15, 6.16) stay green. The solution of part 7, too, is checked only by the part 7 tests. Likewise, the GraphQL bonus of part 5 no longer works as is: the course's guard reads the request with `switchToHttp()`, which doesn't exist for a GraphQL request.

**The bonus exercises.** The Passport tests (`bonus-passport.spec.ts`) are ignored as long as no file in `src/` calls `PassportStrategy(...)`; the Clerk ones (`bonus-clerk.spec.ts`), as long as none imports `@clerk/backend`. As in the course, they mount your strategy (or your `ClerkGuard`, your `ProfilClerk` entity and your `ProfilsService`) in a small, isolated test module. For Clerk, no account is needed: the test makes an RSA key pair, signs tokens that imitate Clerk's, and gives the public key to your guard through `CLERK_JWT_KEY`. The real account (7.26) can't be tested: it would need a secret key and real session tokens.

## Part 8: the lifecycle of a request

No package to install: everything comes from NestJS (and from RxJS, already there).

**What the tests provide.** As in part 7: their own secrets (`JWT_SECRET`, `JWT_REFRESH_SECRET`), `THROTTLE_ACTIF=false`, accounts signed up and logged in through your routes, turned into `vendeur` or `admin` by an SQL `UPDATE`. Shops, products and variants are inserted directly with your entities; orders go through `POST /api/commandes`; the status of an order (8.7) is changed in SQL, as in the course. The internal field of 8.11 can have any name you like: it's the column of `Produit` added on top of those from parts 3 to 7.

**`{ data }` (8.13).** Once your global interceptor is in place, the part 8 tests read `body.data`; before that, `body`: they work in both cases. Errors, however, keep the filter's format (8.14).

**Your tests are judged**, as in part 6, when the course says exactly what to test: those for the request ID (8.4) and the error format (8.14), in your `test/**/*.e2e-spec.ts` files that mention `X-Request-Id`; those for your status guard (8.10), your internal-field interceptor (8.11) and your filter (8.16), in `src/**/*.spec.ts`. They must pass, then fail when a bug is introduced on purpose into your class (a dubious ID reused, a refusal without the status in the message, an undecorated route refused, an absurd ID sent to the database, the internal field visible to everyone or deleted from the original response, a secret in the `500`, a `4xx` logged…). The guard and the interceptor are found on your routes (`POST /api/commandes/:id/expedier`, `GET /api/produits` and `GET /api/produits/:id`): their name and file are up to you. The variables your `.env.test` doesn't give (`JWT_SECRET`…) are provided. The tests of the lifecycle order (8.1 to 8.3) and of the log (8.5) aren't judged: run them yourself.

**What no longer passes.** After 8.13, almost all part 7 tests (and the part 5 and 6 tests that start your application) fail: they read `body.id` or `body.accessToken`, now inside `body.data`. That is the very point of the exercise; run `npm run test:partie-8`. After 8.15, the message of a `409` is no longer the one from your service (`Cette ressource existe déjà`, "this resource already exists"). The part 6 tests that judge your unit tests (6.1 to 6.6, 6.15, 6.16) stay green. The solution of part 8 is checked only by the part 8 tests; its own e2e tests (in `solutions/partie-8/test/`) have been adapted to `{ data }`.

## Part 9: designing a clean API

`@nestjs/swagger` is already in the `package.json`: `npm install` is enough.

**What the tests provide.** As in parts 7 and 8: their secrets, accounts logged in through your routes, products, sellers and variants inserted with your entities, orders placed through `POST /api/commandes`. Each file starts again from an empty database and inserts its own data set (25 products for pagination, a hand-made ranking for 9.12…): they assume no starting data. The documentation is read from the document that your `configurerSwagger(app)` **returns** (otherwise from `/docs-json`); `main.ts` is started once, to check that it publishes `/docs`. Versioning must be enabled in `configurerApp` (the tests call it, like `main.ts` does).

**`{ data }` (8.13) and pages.** The solution of part 9 keeps the global interceptor of 8.13: `GET /v2/api/produits` therefore answers `{ "data": { "donnees": [...], "meta": {...} } }`, and the cursor version `{ "data": { "donnees", "curseurSuivant" } }`. The tests read `body.data` when the response is wrapped, `body` otherwise: both work. The course, however, writes its tests without a wrapper (`r.body.donnees`): that's the Werewolf application, which has no 8.13. The solution also documents this wrapper: `ApiPage` describes `{ data: { donnees, meta } }` (instruction 9.7 asks for it); the tests accept the documentation with or without `data`. Errors aren't wrapped (format of 8.14, plus `champs` in 9.13). Another side effect: the internal-field interceptor (8.11) now receives a page, not an array; the solution teaches it to hide `prixAchat` in `donnees` (the course doesn't say so, and the part 9 tests don't check it).

**Prices "in cents".** Instructions 9.2 and 9.10 talk about prices in cents, but the marketplace has stored its prices in euros since part 5 (a `numeric` column, returned as text: `"30.00"`). The solution keeps euros in the database and reads `prixMin`/`prixMax` in cents (`p.prix * 100 >= :prixMin`); the tests also accept bounds read in euros. The type of the price in `ProduitReponseDto` isn't checked.

**What's up to you.** The names of the ranking fields (9.12): only `rang` is required; revenue can be a number or a string, the seller identified by name or ID; the tie-breaking criterion is yours, it just has to always give the same order. The three routes that carry `@ApiErreurs` (9.14). The default order of v2: the duplicate test (9.9) uses `?tri=id&ordre=desc` if your list doesn't already go from newest to oldest. The active-products filter is checked only on `GET /v2/api/produits`.

**Search** (`?recherche=`, section d of the course) isn't required by any exercise: its tests (`%` and `_` escaped) are ignored (*skipped*) as long as `GET /v2/api/produits` rejects this parameter.

**Your contract test (9.15) is judged**, as in parts 6 and 8: your `test/**/*.e2e-spec.ts` files that call `toMatchFileSnapshot` are run in a copy of your project, with `CI=true` (a missing reference file makes the test fail instead of being created): they must pass with the file you **committed**, then fail when the first field of your `ProduitReponseDto` is renamed in the documentation (the mutation changes the `@ApiProperty` metadata of the loaded class, never your file). A test that freezes only part of the document (`document.info`) doesn't hold up. If your document changed on purpose, rerun your e2e tests with `-u` and commit the file.

**What no longer passes.** Nothing new compared with part 8: the part 6 and 7 tests that failed after 8.13 still fail, the others stay green. The 8.14 test that compares the keys of a failed validation accepts the `champs` of 9.13 (and only on a `400`): `npm run test:partie-8` stays green on the solution of part 9. The solution of part 9 is checked only by the part 9 tests; its own tests (`solutions/partie-9/test/`, including `openapi.snapshot.json`) pass too.

## Part 10: going to production

`@nestjs/terminus`, `ioredis` and `yaml` (to read your YAML files in the tests) are already in the `package.json`: `npm install` is enough. You need **the database and Redis**: `docker compose up -d` (the repository's `compose.yaml` now starts `db` and `redis`). Once you've completed your `compose.yaml` in 10.7, Compose reads your `.env` for `${JWT_SECRET:?…}` and the other required variables, even for `docker compose up -d db redis`: keep them in your `.env`.

**Three ways to check your exercises.**

1. **Your application, started by the tests** as in parts 7 to 9 (their secrets, the test database, and the tests' Redis): environment validation (called directly), `data-source.ts` loaded without `.env`, `RedisThrottlerStorage` on the real Redis, counters that survive a restart, `/sante/pret` with the database closed (`destroy()`, like the course) then Redis disconnected, `trust proxy` (`X-Forwarded-For`), `creerLogger` and the log parameters.
2. **Your compiled application**, started as in production: `nest build` in a copy of your project (your `dist/` isn't touched), then `node dist/main.js` in a separate process, with `NODE_ENV=production` and **no `.env` file**. The tests check there the refusal to start (exit code `1`, the message that names the variables, `NODE_ENV=prod` rejected), `/docs` as `404`, the JSON logs (`params.requeteId`…), `npx typeorm migration:show -d dist/data-source.js` without `.env`, and graceful shutdown: a `SIGTERM` sent during `GET /api/demo/longue` must let the request finish with `200`. Outside a container, NestJS sends the signal back to itself once the requests are done: the process ends with this `SIGTERM` (or exit code `0`), that's normal. If your project doesn't compile, these tests say so first.
3. **Your deployment files**, read without running anything: `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` and `.github/workflows/*.yml`. The names of your services are up to you: the database is the service whose image is PostgreSQL, Redis the one whose image is Redis, the migrations the one whose command contains `migration:run`, the API the remaining service. For the workflow, the "test job" is the one that runs `npm test` (or `npm run test:partie-…`).

**Docker, for real (optional).** `docker.spec.ts` builds your image (`docker build`, one to three minutes), checks `id` (not root), `ls -a` (only `dist`, `node_modules`, `package.json`), exit code `1` without variables, `docker image inspect` (only `NODE_ENV=production`), the presence of the TypeORM CLI and the absence of the NestJS one, then validates your files with `docker compose config` (without starting anything). The test image is deleted at the end, nothing is pushed. These tests are **ignored** (*skipped*) if `docker info` doesn't answer, in a CI (`CI` or `GITHUB_ACTIONS` variables: they never run on GitHub), or with `TESTS_DOCKER=0`; `TESTS_DOCKER=1` forces them.

**Your tests are judged**, as in parts 6, 8 and 9: your test of `validerEnvironnement` (10.1: conversion of `NOMBRE_MAX_PRODUITS`, `DB_HOST` required, `NODE_ENV (isIn)`), your `src/journal.spec.ts` (10.11: text in production, parameters or context lost, `debug` written in production, JSON in development), your e2e files that mention `/sante/pret` (10.10: ready always at `200`, `503` without the report, liveness that checks the database, `X-Request-Id` on `/sante/pret`) and `X-Forwarded-For` (10.15: `trust proxy` turned off). Your abuse test file (any e2e file that writes `THROTTLE_ACTIF = 'true'`) is run **twice in a row**: without `flushdb()` before each test, the second run fails (10.8). `REDIS_HOST` and `REDIS_PORT` are imposed (like `DB_*`); the rest comes from your `.env.test`, or is provided if missing there.

**Redis gets emptied.** Like the course's `beforeEach`, the tests that turn rate limiting back on empty the tests' Redis (`FLUSHDB`): don't keep anything important in it. The part 7 abuse test empties it too, if it answers (otherwise, the counters were still in memory).

**What's left for you to do yourself.** Remove `reflect-metadata` and note the error (10.1); the version without `@IsIn` and `curl -i` (10.2); the `ENOENT` error before the fix (10.3); `docker build`, the sizes from `docker images` and the naive version (10.4); `CACHED`, the times and the size of the context (10.5); `Dockerfile.fuite`, `docker history`, `docker rmi` and `npm run migration:run` in the image (10.6); everything run with `docker compose`: `ps`, `\dt`, `No migrations are pending` (10.7), the `429` after `docker compose restart api` (10.8), the three outages and the clock drift (10.9), the `healthy`/`unhealthy` state (10.10), `docker compose logs api | grep` (10.11), `docker compose stop`, `-t 2` and the exit codes (10.12); fixing the 8.5 test (10.11, not judged); the push, the Actions tab, actionlint and the faulty migration (10.13); the Packages tab, `docker pull`, `id` and the pull request (10.14); `pull`/`up -d` of `compose.prod.yaml` and `curl http://127.0.0.1:3000/sante/pret` (10.15).

**Your fork's CI.** The repository's workflow now starts a Redis in both of its jobs (`REDIS_HOST: localhost`). In 10.13, you add `npm run build` and the migrations before the tests. In 10.14, your `image` job depends (`needs`) on the test job: but `npm test` runs **all** the parts, including those that can no longer pass on your final code, and the `exercices` job has `continue-on-error: true`. So the solution of part 10 runs `npm run test:partie-10` in this job, without `continue-on-error`, so that `needs` makes sense. It also adds the migration for `ProfilClerk` (bonus 7.25), which `migration:generate --check` demands: the e2e tests created the table with `synchronize`, and no migration had ever created it.

**What no longer passes.** Nothing new for parts 8 and 9: their tests pass on the solution of part 10. The part 3 to 7 tests that already failed on the solution of part 9 still fail, and only those. The solution of part 10 is checked only by the part 10 tests; its own tests (`solutions/partie-10/test/`, including the contract's reference file, updated with `/sante/pret` and `/api/demo/longue`) pass too.

## Part 11: going further

The part 11 packages are already in the `package.json`: `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io-client` (for the tests), `@nestjs/bullmq`, `bullmq`, `@socket.io/redis-adapter` and, for bonus e, `stripe`. `npm install` is enough (npm may show an `allow-scripts` warning for `msgpackr-extract`, an optional BullMQ accelerator: without it, BullMQ works anyway). You need **the database and Redis** (`docker compose up -d`), as in part 10.

**What the tests provide.** As since part 7: their secrets, accounts signed up and logged in through your routes, turned into `vendeur` or `admin` in SQL, shops, products and variants inserted with your entities, orders placed through `POST /api/commandes` (with the buyer's token). In addition: `DELAI_PAIEMENT_MS=3600000` (no order expires during a test, except in those that set 200 ms, 5 s or 0), and `WEBHOOK_SECRET`, the secret they sign their deliveries with. Your application is created with `rawBody: true`, as the course has the tests repeat (11.13), then listens on a **free port**: real `socket.io-client` clients connect to it, over WebSocket, with `io(url, { auth: { jeton } })` (the token is also in `auth.token` and the `Authorization` header, if you read it there). So your gateway must attach to the API's server (`@WebSocketGateway()` without a port number; a `namespace` is accepted), and `RedisIoAdapter` must be plugged in inside `configurerApp` (11.9), where the tests find it.

**Waiting for things, never random delays.** An expected event has 3 to 5 seconds to arrive; past that, the message says which one is missing and why. To check that a client receives **nothing**, the test has your server send one last message to that client, and waits for it to arrive: since socket.io delivers in order, everything your code emitted before is already there (it's the course's round trip, done on the server side). Jobs are awaited in Redis (`QueueEvents`), whatever worker or instance processes them. Your queues are found in your application, **whatever their names**, and emptied (`obliterate`) before each test: don't keep anything in them. To run an expiration without waiting an hour, the test moves the job forward (`job.promote()`).

**The restart (11.9).** In tests, your application empties the database on every start (`dropSchema`, 6.12): the order of the expiration would disappear with it, and the job would return `'ignoré'`. So the test puts the order and its buyer back into the database, as they were, after the new application starts and before the job's time. It first checks, with the application stopped, that the job is still waiting in Redis. For the two instances, both applications run in the same process; the worker of the first one is paused (`worker.pause()`).

**What's up to you.** The shape of `produit` in `commande:creee` (the name, the ID, or an object that carries one or the other); the items of the 11.6 acknowledgment (`commandeId` or `id`, and their `lignes`); the names of your queues and your files; the name of the `Commande` → `Compte` relation (11.5); the field that carries the reason for a failed import (11.11: the test looks for `job.failedReason` in the response); the response to an unknown order (11.15: a `200` or a `4xx`, never a `500`). HTTP responses can be wrapped (`{ data }`, 8.13) or not.

**The bonus exercises.** The job queue tests (`bonus-imports.spec.ts`) are ignored (*skipped*) as long as no route in `src/` contains `imports`; the webhook ones (`bonus-webhooks.spec.ts`), as long as no file imports `stripe`. To make **one** write fail (the third product of 11.11, the payment of 11.15), the test sets up a failure in PostgreSQL itself (a trigger, removed afterwards): your code isn't touched, however it writes (repository, transaction, the course's `vi.spyOn`). No Stripe account: deliveries are signed by the test with `generateTestHeaderString`, including one written with spaces (only the **raw** body has the right signature). `main.ts` is started once, to check its `rawBody: true`.

**What's left for you to do yourself.** The typed interfaces (11.1: nothing can be checked at runtime); the attempt without a filter, the test's error and the content of the `exception` event (11.2); removing the `getType() !== 'http'` line, then the `cors` option, and noting what happens (11.3); removing the line filtering and watching **your** test fail (11.5); the `expiration:12` ID and its error (11.7); what `file.remove(…)` returns for an unknown ID, and why `getJob` (11.8); the error of your test without the adapter (11.9); your sentence about `removeOnComplete` (11.12); the message without `rawBody`, the status of the second delivery without deduplication (11.13, 11.14); your sentence about the unknown order (11.15). **Your own tests** (the course asks for them in every exercise) aren't judged in this part: write them anyway, those of the solution (`solutions/partie-11/test/`) can inspire you.

**The global guard.** The fix from section a (`if (contexte.getType() !== 'http') return true;` at the top of your `AuthGuard`) is essential: without it, every gateway event crashes in the guard. It has a side effect you should know about: a GraphQL request (bonus of part 5) isn't `http` either (`getType()` is `'graphql'`); it now goes through the guard **without a token**. The solution keeps this behavior from the course; if you keep the GraphQL bonus, handle this context separately.

**What no longer passes.** Nothing new: on the solution of part 11, the tests of parts 8, 9 and 10 all pass, and the part 3 to 7 tests that already failed on the solution of part 10 still fail, and only those. Three traps, for your code:

- if your environment validation **requires** `DELAI_PAIEMENT_MS` or `WEBHOOK_SECRET`, the 10.1 tests, which call it with a complete environment… from part 10, fail. Give the delay a default value, and read the secret with `getOrThrow` at the moment you use it, like the course (the other tests provide both variables);
- `configurerApp` now reads the configuration (the Redis address, for `RedisIoAdapter`): an e2e test that mounts a small module without `ConfigModule` (the `test/prix.e2e-spec.ts` of part 6) can no longer call it. Add `ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })` to that module, like the solution;
- the course's adapter closes its Redis connections with `quit()`, even while they are still opening (an application stopped right after starting, which many tests do): pending subscriptions are rejected (`Unhandled Rejection: Connection is closed.`), and Vitest counts these errors against your tests, including those judged by parts 9 and 10. The solution waits for each connection to finish opening before closing it (`redis-io.adapter.ts`); the part 11 tests, for their part, wait for the adapter to be ready before going on.

The solution of part 11 is checked only by the part 11 tests, and its workflow runs `npm run test:partie-11`. Its own tests (`solutions/partie-11/test/`) pass too: the contract's reference file has been updated with the import routes (the webhook, called by the provider, is excluded from the documentation with `@ApiExcludeController()`). Two differences from the course code, flagged in comments: `marquerPayee(id, base?)` accepts the entity manager of the webhook's transaction (11.14), so that the payment and the record of the event are rolled back together; and the closing of the adapter, above. In its tests, `DELAI_PAIEMENT_MS` is read once, when `AppModule` is loaded: so the timer tests move jobs forward with `job.promote()` instead of changing the delay.

The other parts will come as the course is written.
