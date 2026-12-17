# NestJS Open · ejercicios

[Français](README.md) · [English](README.en.md) · **Español** · [Deutsch](README.de.md) · [한국어](README.ko.md) · [简体中文](README.zh.md)

El repositorio de ejercicios del curso [NestJS Open](https://github.com/bu7ch/nestjs-open). Aquí escribes tus ejercicios, desde los pequeños archivos de las partes 1 y 2 hasta tu **marketplace** a partir de la parte 3; unos tests te dicen si cada ejercicio está superado.

## Empezar

1. Haz un **fork** de este repositorio (botón *Fork* en GitHub) y luego clona tu fork.
2. Instala y arranca:

   ```bash
   npm install
   npm run start:dev
   ```

3. Haz los ejercicios de una parte del curso: en `partie-1/` y `partie-2/` para las dos primeras, en `src/` a partir de ahí.
4. Compruébalos:

   ```bash
   npm run test:partie-1   # los ejercicios de la parte 1 (en partie-1/)
   npm run test:partie-2   # los ejercicios de la parte 2 (en partie-2/; el puerto 3000 debe estar libre)
   npm run test:partie-3   # los ejercicios de la parte 3
   npm run test:partie-4   # los ejercicios de la parte 4
   npm run test:partie-5   # los ejercicios de la parte 5 (base de datos arrancada)
   npm run test:partie-6   # los ejercicios de la parte 6 (tus propios tests, base arrancada)
   npm run test:partie-7   # los ejercicios de la parte 7 (autenticación, base arrancada)
   npm run test:partie-8   # los ejercicios de la parte 8 (ciclo de vida de una petición, base arrancada)
   npm run test:partie-9   # los ejercicios de la parte 9 (diseñar una API limpia, base arrancada)
   npm run test:partie-10  # los ejercicios de la parte 10 (puesta en producción, base Y Redis arrancados)
   npm run test:partie-11  # los ejercicios de la parte 11 (tiempo real, colas de tareas, webhooks; base Y Redis)
   npm test                # todas las partes
   ```

   O un solo ejercicio cada vez, por su número:

   ```bash
   npm run exo 5.7
   ```

   Si ningún test comprueba el ejercicio, el comando te lo dice y te da la lista de los que sí se comprueban.

Un test que falla te dice **qué ejercicio** comprueba (`3.6 · …`) y a menudo qué falta. Al principio todo está en rojo: es normal.

En cada `push`, GitHub Actions lanza los mismos tests en tu fork (pestaña *Actions*). El trabajo `exercices` es opcional: puede estar en rojo mientras no hayas terminado.

## Empezar en otra parte

Cada parte se apoya en la anterior. Si te atascas, o si ya conoces las primeras partes, puedes partir de la solución de la parte anterior:

```bash
npm run reprendre 6    # empieza la parte 6, con la solución de la parte 5
```

- `src/` y `test/` se **sustituyen por completo**. Los demás archivos de la solución (`Dockerfile`, `compose.yaml`…) se copian encima de los tuyos.
- El comando se niega a arrancar si tienes trabajo sin guardar en Git (`git commit`): así tu código anterior siempre se puede recuperar.
- Descarga la solución: necesitas Internet. No toca ni tu `.env`, ni tu base, ni `bonus-nba/`. Muestra las variables que le faltan a tu `.env` y el comando que crea las tablas.
- Si tu base ya contiene las tablas de un intento anterior, la migración falla. `docker compose down -v` borra la base **y todos sus datos**; luego `docker compose up -d` crea una vacía.

## Lo que comprueban los tests (y lo que no)

- Comprueban el **comportamiento** (las URL, los códigos de estado, los datos devueltos, los mensajes de validación) y algunas decisiones de estructura que pide el curso (`ProduitsModule`, `ProduitsService`…, en las ubicaciones que genera `npx nest g`).
- A partir de la parte 4, arrancan tu aplicación **como de verdad**, ejecutando tu `main.ts` (con su `ValidationPipe` y su `ConfigService`), o tu `configurerApp` una vez escrito en la parte 6.
- **Nunca leen tu `.env`**: cada test aporta sus propias variables (`PORT`, `NOMBRE_MAX_PRODUITS`, `DB_*`, `JWT_SECRET`, `REDIS_*`…). Guarda tu `.env` para `npm run start:dev`.
- En la parte 9, si existe, tu `src/configurer-swagger.ts` se llama después de `configurerApp`, **antes** de `app.init()` (como en el curso).
- No comprueban los ejercicios «manuales»: instalar, cambiar de puerto, romper a propósito una inyección para leer el error. Esos los marcas tú mismo en el sitio.
- No evalúan el estilo de tu código.

## Base de datos (a partir de la parte 5)

El repositorio incluye un `compose.yaml`: un PostgreSQL 16 con el usuario, la contraseña y la base `marketplace` (la de tu `.env`, para `npm run start:dev`, las migraciones y `npm run seed`), más una segunda base, **`marketplace_test`**, reservada a los tests y creada en el primer arranque por `docker/initdb/`.

```bash
docker compose up -d      # o: podman compose up -d
```

Es el archivo que el curso te hace escribir en el ejercicio 5.1 (con el nombre `docker-compose.yml`): léelo, pero no crees un segundo, Docker daría prioridad a `compose.yaml`. Si tu volumen existía antes de que se añadiera `docker/initdb/` (entonces la base de test no se crea), créala a mano:

```bash
docker compose exec db psql -U marketplace -d marketplace -c 'CREATE DATABASE marketplace_test;'
```

A partir de la parte 10, el mismo `compose.yaml` arranca también **Redis** (`redis:7-alpine`, puerto 6379): los tests de la parte 10 se conectan a él con `REDIS_HOST=localhost` y `REDIS_PORT=6379` (fijados en `vitest.config.ts`, se pueden sobrescribir: `REDIS_PORT=56379 npm test`). Si el contenedor de tu base ya está en marcha, basta con `docker compose up -d redis`.

Los tests se conectan con `DB_HOST=localhost`, `DB_PORT=5432`, `DB_USER=marketplace`, `DB_PASSWORD=marketplace` y `DB_NAME=marketplace_test` (fijados en `vitest.config.ts`, se pueden sobrescribir: `DB_PORT=55432 npm test`). **Rechazan cualquier base cuyo nombre no termine en `_test`**: borran sus tablas. Cada archivo de test parte de tablas nuevas y vacías, recreadas a partir de tus entidades; las migraciones (ejercicios 5.14 a 5.16) se prueban aparte, ejecutándolas sobre una base vaciada. Si PostgreSQL no responde, el mensaje te dice que lances `docker compose up -d`.

Una vez tu aplicación conectada a la base (parte 5), los tests de las partes 3 y 4 ya no pueden pasar con tu código: esperan productos en memoria desde el arranque y un método `categories()` síncrono. Es normal: lanza `npm run test:partie-5`, no `npm test`. Lo mismo ocurre con las soluciones: cada una solo se comprueba con los tests de su parte.

Del mismo modo, después de la parte 6 (sección d), cuatro tests de la parte 5 ya no pasan con tu código, y es a propósito: en test, tu aplicación vacía la base en cada arranque (`dropSchema`) y la crea con `synchronize` (el 5.14 espera `synchronize: false`, y tres tests reinician la aplicación contando con encontrar sus datos).

## Las soluciones

Las soluciones no están en esta rama, para que no te las encuentres por casualidad: están en la rama `solutions` del repositorio del curso. Para leer la de una parte, **después** de haberlo intentado:

```bash
npm run solution 5     # la copia en solutions/partie-5/, sin tocar tu código
```

Git ignora la carpeta `solutions/`: puedes borrarla cuando quieras. `solutions/partie-N/src` contiene la solución de la parte N (`solutions/partie-1/partie-1` y `solutions/partie-2/partie-2` para las dos primeras). Sirve para dos cosas: demostrar que los ejercicios se pueden hacer (GitHub Actions comprueba que cada solución pasa sus tests) y sacarte de un apuro **después** de haberlo intentado. Cada solución es una copia completa de `src/`: la solución de la parte 4 retoma la de la parte 3. A partir de la parte 6, también contiene lo que escribes fuera de `src/`: `test/`, `.env.test`, `vitest.config.unit.ts` y `vitest.config.e2e.ts`; en la parte 10, `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` y `.github/workflows/ci.yml`. Desde la parte 8, las variables de test de la solución están en `vitest.config.e2e.ts` (y no en un `.env.test`).

```bash
npm run verifier:solutions      # todas las soluciones
npm run verifier:solutions 3    # solo la parte 3
```

## Partes cubiertas

| Parte | Ejercicios comprobados por tests | Bonus comprobados | Para comprobar tú mismo |
|---|---|---|---|
| 1 · JavaScript y TypeScript | 1.1 a 1.5 (`decrire`, `ajouterJoueur` y `main.mjs`, `compterVotes`, `attendre`, `attendreEnParallele`), 1.6 y 1.7 (`chargerJoueur`, `chargerJoueurPromesse`, `chargerJoueurAvecRepli`), 1.8 a 1.11 (`types.ts` compila, `phaseSuivante('matin')` rechazado), 1.12 a 1.14 (`Joueur`, `@Journal()`, `@Horodate()`) | — | lo que muestran `main.mjs` (1.2) y el `.then()` (1.4) |
| 2 · Node.js y un primer servidor | 2.1 a 2.4 (`partie-2/serveur.mjs`, lanzado tal cual), 2.5 y 2.7 (`package.json`: `type`, `start`, `dev`), 2.8 a 2.14 (`partie-2/projet/serveur.js`: rutas Express, filtro, registro, `x-pseudo`, 404) | — | 2.6 (las preguntas), el reinicio de `npm run dev` (2.7) |
| 3 · Tu primer servidor NestJS | 3.4 a 3.11 (productos, categorías, módulos, servicios) | — | 3.1 a 3.3, 3.12 |
| 4 · Validar los datos | 4.1, 4.2, 4.4 a 4.13 (DTO, class-validator, pipes, `.env` y `ConfigService`) | 4.14 a 4.16 (Joi, Zod), 4.17 a 4.22 (proyecto NBA) | 4.3; el mensaje exacto del 4.13; `z.infer` (4.15) y la conexión del pipe Zod a la ruta (4.16) |
| 5 · Base de datos | 5.1 (conexión TypeORM), 5.3 a 5.18 (entidades, repositorio, relaciones, cascada, `409`, migraciones, datos de prueba) | 5.22 a 5.24 (GraphQL) | 5.1 (Docker/Podman, `.env`), 5.2; las observaciones `\dt`/`\d`/`psql`; el error SQL del 5.13 (`varianteId` 999); los scripts `migration:*` y `seed` de `package.json`, `migration:show` y la prueba de `synchronize` del 5.16; el segundo campo del `@InputType` (5.24); 5.19 a 5.21 (Prisma) |
| 6 · Probar tu API | 6.1 a 6.6, 6.9, 6.11 a 6.16 (tus tests unitarios, dobles de prueba, e2e, base de test, cobertura: ver más abajo) | — | 6.7, 6.8, 6.10 (romper a propósito y anotar el error); «míralos fallar» (6.1, 6.3); el `curl` y el prefijo `v1` del 6.11; `\dt` y `DB_NAME=marketplace npm run test:e2e` (6.12); «anota qué test cae» y los cinco lanzamientos (6.14); los porcentajes y el informe HTML (6.15); el test perezoso y el umbral subido a 100 (6.16) |
| 7 · Autenticación | 7.2 (entidad `Compte`, migración), 7.4 a 7.6 (registro, argon2, `409`, inicio de sesión, JWT, `Identifiants invalides`, hash falso), 7.8 a 7.10 (guard global, `@Public()`, tokens rechazados, `GET /api/auth/moi`), 7.12 a 7.14 (roles, orden de los guards, propiedad de los productos), 7.15 a 7.17 (refresh token, rotación, reutilización, cierre de sesión, `jwtid`), 7.18 a 7.20 (throttler, `THROTTLE_ACTIF`, helmet, CORS) | 7.21, 7.22 (Passport), 7.25 (Clerk, con claves fabricadas por el test) | 7.1, 7.3, 7.7 (scripts fuera de la aplicación); `\d comptes` (7.2), la decodificación a mano (7.5), las mediciones de tiempo (7.6); **tus propios tests** (unitario del 7.4, e2e de los 7.10, 7.12, 7.16, 7.18, 7.20) y la adaptación de los de la parte 6 (7.8); romper a propósito y anotar: 7.11, 7.13, 7.17, la cuenta del 7.19; las dos sesiones del 7.17; `curl -i` (7.20); 7.23, 7.24, 7.26 |
| 8 · El ciclo de vida de una petición | 8.4 (`RequeteIdMiddleware`, `X-Request-Id`), 8.6 (`/sante` excluida, `X-Serveur`), 8.7 (estado del pedido, migración, `@StatutRequis`, `POST /api/commandes/:id/expedier`), 8.8 (`GET /api/vendeurs/:vendeurId/commandes` reservado al propietario y al admin), 8.9 (el identificador absurdo responde `400`), 8.11 (campo interno oculto), 8.12 (`DelaiMaximalInterceptor`), 8.13 (`{ data }`), 8.14 a 8.16 (`ToutesExceptionsFilter`, `409` de los códigos SQL, `500` mudo); **tus tests** de los 8.4, 8.10, 8.11, 8.14 y 8.16, juzgados por mutación | — | 8.1 a 8.3 (tus tests del orden del ciclo de vida); 8.5 (el registro y la veintena de lanzamientos); «romper a propósito» del 8.9; la ruta de demostración del 8.12 y lo que implica; los tests que caen en el 8.13; el mensaje cambiado del 8.15; el olvido de `vi.restoreAllMocks()` del 8.16; el middleware *funcional* del 8.6 (solo se comprueba la cabecera) |
| 9 · Diseñar una API limpia | 9.1 (`configurerSwagger`: título, descripción, `addBearerAuth`, rutas, `/docs` y `/docs-json` sin token, llamada en `main.ts`), 9.2 (`ProduitReponseDto` descrito, `@ApiOkResponse`, `@ApiTags`, `@ApiBearerAuth` salvo en las rutas `@Public()`), 9.4 a 9.6 (`VERSION_NEUTRAL`, `/v2`, `/v1` en `404`, `Deprecation`/`Sunset`, `deprecated`, el detalle en los dos mundos), 9.7 a 9.9 (paginación, límites, `meta`, `@Type`, `ApiExtraModels`, cursor, duplicado de las páginas tras añadir un elemento), 9.10 y 9.11 (filtros, total filtrado, `prixMin`/`prixMax`, productos activos, ordenación por lista blanca, desempate), 9.12 (clasificación de los vendedores por agregación), 9.13 (`champs`), 9.14 (`ErreurDto`, `ApiErreurs`, ninguna referencia colgante); **tu test** del contrato congelado (9.15), juzgado por mutación | la búsqueda con `%` y `_` escapados (sección d, no la piden los ejercicios) | Authorize y la prueba en `/docs` (9.1); el esquema vacío sin `@ApiProperty` (9.2); 9.3 (tus tests del documento, la llamada después de `app.init()`, la política `NODE_ENV`); **tus tests** de los 9.4 a 9.14; «anota el mensaje» y `/docs-json` sin `ApiExtraModels` (9.8, 9.14); la rama desechable `id DESC, (SELECT 1/0)` y el test sin el `if` del desempate (9.11); `-u`, el diff y tu frase sobre el cambio incompatible (9.15) |
| 10 · Puesta en producción | 10.1 (validación de todo el entorno, mensaje de una línea), 10.2 (negativa a arrancar, código 1; `/docs` en `404` en producción), 10.3 (`data-source.ts` y `migration:show` sin `.env`), 10.4 a 10.6 (Dockerfile multietapa, `USER` no root, `CMD` sobre `node`, `.dockerignore`, orden de las capas, ningún secreto en `ENV`/`ARG`), 10.7 (`compose.yaml`: servicios, healthchecks, `depends_on` y condiciones, variables), 10.8 (validación de Redis, `RedisThrottlerStorage`, contadores que sobreviven al reinicio), 10.10 (`/sante` y `/sante/pret`, 503 con la base o Redis cortados, `@SkipThrottle`, exclusión `sante{/*reste}`), 10.11 (`creerLogger`, parámetros del middleware, registros JSON de la aplicación compilada), 10.12 (`GET /api/demo/longue`, `SIGTERM` que deja terminar la petición, `stop_grace_period`), 10.13 y 10.14 (el workflow: servicios, build, migraciones, job `image`, GHCR), 10.15 (`compose.prod.yaml`, `trust proxy`); **tus tests** de los 10.1, 10.10, 10.11 y 10.15 juzgados por mutación, tu archivo de los abusos lanzado dos veces (10.8) | — | ver la sección «Parte 10»: las mediciones (tamaños, tiempos, `CACHED`, contexto), `Dockerfile.fuite` y `docker history`, todo lo que se lanza con `docker compose` (10.7 a 10.12), 10.9, el push, la pestaña Actions, actionlint y la migración defectuosa (10.13), GHCR (10.14), el lanzamiento de `compose.prod.yaml` (10.15) |
| 11 · Para ir más lejos | 11.1 (`vendeur:suivre`, sala `vendeur:<id>`, acuse `{ ok: true }`, `commande:creee` solo al vendedor afectado), 11.2 (DTO, `ErreursWsFilter`: errores de validación y vendedor desconocido en el acuse), 11.3 (el guard global deja pasar los gateways; `cors` del gateway, `mechant.example` rechazado), 11.4 (`Jeton manquant`, `Jeton invalide ou expiré`, propietario o admin, nada para los demás), 11.5 (cada uno sus líneas, `Commande` → comprador rellenado desde el token y su migración, sala `compte:<id>`, `commande:statut` solo al comprador), 11.6 (recuperación en el acuse, `disconnect()`/`connect()` y corte real), 11.7 (job diferido `expiration` / `expiration-<id>` con el retraso `DELAI_PAIEMENT_MS`, `annulee` e `ignoré`, `commande:statut`, de verdad a 200 ms), 11.8 (`marquerPayee`: `payee`, job retirado de Redis), 11.9 (el job sobrevive al reinicio; dos instancias y `RedisIoAdapter`) | 11.10 a 11.12 (importación CSV: `202`, `GET /api/imports/:id`, reintentos sin duplicados, backoff, `UnrecoverableError`, `jobId` por huella), 11.13 a 11.15 (webhook firmado: cuerpo en bruto, `rawBody` en `main.ts`, `400` para las firmas falsas, ausentes, antiguas o de un cuerpo modificado, duplicado, entregas simultáneas, caída y luego reenvío, pedido desconocido) | ver la sección «Parte 11»: las interfaces tipadas (11.1), las pruebas de «romper a propósito» y lo que anotas en ellas (11.2, 11.3, 11.7, 11.8, 11.9, 11.13, 11.14), **tus propios tests** (no juzgados), las frases que debes escribir (11.12, 11.15) |

En las partes 1 y 2, escribe cada ejercicio en el archivo que indica su enunciado, en `partie-1/` o `partie-2/`, y **exporta** lo que pide: los tests lo importan. Los de la parte 2 lanzan tu servidor con `node`, como tú, en el puerto 3000: detén tu propio servidor antes de lanzarlos. Express ya está instalado en la raíz; tu `npm install express` en `partie-2/projet/` (2.8) no molesta.

En la parte 4, `class-validator`, `class-transformer`, `@nestjs/config`, `joi` y `zod` ya están en el `package.json`: basta con `npm install`.

El **proyecto bonus NBA** (ejercicios 4.17 a 4.22) es un proyecto aparte: escríbelo en la carpeta `bonus-nba/src/` (con su propio `main.ts` y su `app.module.ts`, `equipes/`, `joueurs/`…), no en `src/`. Comparte las dependencias del repositorio (y el `.env` de la raíz: añade ahí `NOMBRE_MAX_JOUEURS`); arráncalo con `npm run start:nba` y pruébalo con `npm run test:partie-4`.

Los bonus Joi y Zod comprueban el comportamiento, no la biblioteca: el 4.14 también pasa con tu validación del 4.13. El 4.16 prueba tu `ZodValidationPipe` solo: conectado a `POST /api/produits`, sustituiría las reglas de los ejercicios 4.5 a 4.7 (variantes, campos de más), que el resto del curso conserva.

En la parte 5, `@nestjs/typeorm`, `typeorm` y `pg` ya están en el `package.json`, así como los paquetes del bonus GraphQL (`@nestjs/graphql`, `@nestjs/apollo`, `@apollo/server`, `graphql`, `@as-integrations/express5`): basta con `npm install`. Escribe tus migraciones en `src/migrations/` (la ruta que da el curso): los tests las ejecutan desde ahí. Los tests ejecutan el script `src/seed.ts` sobre la base de test (nunca sobre `marketplace`).

El **bonus GraphQL** (ejercicios 5.22 a 5.24) se hace en la marketplace, junto a la API REST. Sus tests (`bonus-graphql.spec.ts`) se **ignoran** (*skipped*) mientras ningún archivo de `src/` llame a `GraphQLModule.forRoot(...)`: sin el bonus, `npm run test:partie-5` sigue en verde. El **bonus Prisma** (ejercicios 5.19 a 5.21) no se prueba: el curso lo hace en un proyecto NestJS separado, con su propia base, un cliente generado (`prisma generate`) y la CLI `prisma migrate dev`; nada de eso tiene sitio en este repositorio.

## Parte 6: tus tests, juzgados por tests

En la parte 6, eres **tú** quien escribe tests. Así que los del repositorio comprueban tus tests. No miran ni su forma ni sus nombres: los ejecutan.

**Los comandos del curso.** Aquí, `npm test` lanza los tests del repositorio (todas las partes). Para TUS tests, usa:

| El curso dice | Aquí, escribe | Lo que lanza |
|---|---|---|
| `npm test` | `npm run test:unit` | tus tests unitarios, `src/**/*.spec.ts` (configuración: `vitest.config.unit.ts`) |
| `npm run test:watch` | `npm run test:unit:watch` | los mismos, relanzados cada vez que guardas |
| `npm run test:e2e` | `npm run test:e2e` | tus tests de extremo a extremo, `test/**/*.e2e-spec.ts` (configuración: `vitest.config.e2e.ts`) |
| `npm run test:cov` | `npm run test:cov` | tus tests unitarios, con la cobertura |

Los dos archivos de configuración son los de un proyecto generado por `nest new`, con una diferencia: `include` se limita a `src/` y `test/` (el curso escribe `**/*.spec.ts`, que aquí recogería los tests del repositorio y los de las soluciones). Donde el curso modifica `vitest.config.ts` (6.15, 6.16), modifica `vitest.config.unit.ts`.

**Cómo se juzgan tus tests** (`npm run test:partie-6`):

1. Tu proyecto se **copia en una carpeta temporal** (tu repositorio nunca se modifica), y allí se lanzan tus tests con Vitest. Todos deben pasar. Durante tus tests **unitarios**, la base es inaccesible: no deben necesitarla (6.6: dobles de prueba). Tus tests **e2e** apuntan a la base de test del repositorio (las variables `DB_*` vienen impuestas); el resto (`NOMBRE_MAX_PRODUITS`…) debe venir de tu `.env.test`, que por tanto debes subir con un commit (no contiene ningún secreto).
2. Luego se relanzan varias veces, cada vez con **un bug introducido a propósito** en tu código: un tramo de precio desplazado en una unidad, un total que ya no se redondea, una cantidad de 0 aceptada, una transición `livree → annulee` permitida, un `save` llamado pese al límite, una ruta que responde `204` sin borrar nada, un `409` ocultado… Es lo que se llama una **mutación**. Un test útil debe **caer**: si todos tus tests siguen en verde con el bug, el ejercicio no se valida, y el mensaje te dice qué bug pasó desapercibido. Un `expect(true).toBe(true)`, o un test que llama al código sin comprobar nada, no resiste ninguna mutación.
3. Las mutaciones **no escriben en tu código**: lo envuelven y solo cambian su comportamiento en el caso concreto (por ejemplo: «para 10 unidades, precio completo»). Tus mensajes de error, tu redondeo, tus nombres de métodos, la ubicación de tus archivos siguen siendo tuyos. El curso no dice dónde escribir `PrixService` ni `transitionner`: los tests los buscan en todo `src/` (`transitionner` puede ser una función exportada o un método de clase).
4. Para los ejercicios 6.12 a 6.16, tu aplicación y tu configuración se comprueban directamente: `.env.test` leído en test (y no `.env`), `dropSchema` y `synchronize` en test, la protección `_test`, un `TRUNCATE … RESTART IDENTITY` antes de cada test, `fileParallelism: false`, `coverage.include`/`exclude` y el umbral `lines: 80` (no hace falta alcanzar el umbral: el curso te lo hace configurar, no superar).

Los ejercicios en los que rompes algo a propósito para leer el error (6.7, 6.8, 6.10…) los marcas tú mismo. Si conservas el prefijo `v1` del 6.11, los tests de la parte 6 lo siguen; los de las partes 3 a 5, no.

## Parte 7: la autenticación

Los paquetes de la parte 7 ya están en el `package.json`: `argon2`, `@nestjs/jwt`, `@nestjs/throttler`, `helmet`, y los de los bonus (`@nestjs/passport`, `passport`, `passport-jwt`, `@types/passport-jwt`, `@clerk/backend`). Basta con `npm install` (npm puede mostrar un aviso `allow-scripts` para `argon2`: el paquete funciona igualmente).

**Lo que aportan los tests.** Arrancan tu aplicación con sus propios `JWT_SECRET` y `JWT_REFRESH_SECRET` (de más de 32 caracteres), y con `THROTTLE_ACTIF=false`. Conocer esos secretos les permite comprobar la firma de tus tokens y fabricar otros (caducados, falsificados, firmados con otro secreto) sin esperar nada. Se registran e inician sesión **a través de tus rutas** (`POST /api/auth/inscription`, `POST /api/auth/connexion`) para obtener un token, y convierten una cuenta en `vendeur` o `admin` con un `UPDATE` SQL, como el curso. Comprueban en la base que ni la contraseña ni el refresh token se guardan en claro (huella argon2).

**La limitación de tasa** está desactivada (`THROTTLE_ACTIF=false`), salvo en los tests que la comprueban: cada uno arranca su propia aplicación, por tanto contadores nuevos, y comprueba el 6.º intento (o la petición 101) sin esperar a que acabe el minuto. Mientras tu `skipIf` no lea `process.env.THROTTLE_ACTIF` (7.19), tus rutas de autenticación responden `429` en los demás tests: el mensaje te lo indica.

**Para TUS tests** (`npm run test:e2e`), añade a tu `.env.test` un `JWT_SECRET` y un `JWT_REFRESH_SECRET` de test (nunca los de tu `.env`), y `THROTTLE_ACTIF=false`. Tus tests no se juzgan en la parte 7 (ese era el papel de la parte 6): escríbelos de todos modos, el curso los pide.

**Lo que ya no pasa.** Desde la parte 7, los tests de las partes 5 y 6 que arrancan tu aplicación ya no pueden pasar con tu código: la arrancan sin `JWT_SECRET` (que ahora rechaza) y llaman a tus rutas sin token (`401` una vez puesto el guard global, 7.8). Es normal: lanza `npm run test:partie-7`. Los de la parte 6 que juzgan tus tests unitarios (6.1 a 6.6, 6.15, 6.16) siguen en verde. La solución de la parte 7 también se comprueba solo con los tests de la parte 7. Del mismo modo, el bonus GraphQL de la parte 5 ya no funciona tal cual: el guard del curso lee la petición con `switchToHttp()`, que no existe para una petición GraphQL.

**Los bonus.** Los tests de Passport (`bonus-passport.spec.ts`) se ignoran mientras ningún archivo de `src/` llame a `PassportStrategy(...)`; los de Clerk (`bonus-clerk.spec.ts`), mientras ninguno importe `@clerk/backend`. Como en el curso, montan tu estrategia (o tu `ClerkGuard`, tu entidad `ProfilClerk` y tu `ProfilsService`) en un pequeño módulo de test aislado. Para Clerk no hace falta ninguna cuenta: el test fabrica un par de claves RSA, firma tokens que imitan los de Clerk y da la clave pública a tu guard mediante `CLERK_JWT_KEY`. La cuenta real (7.26) no se prueba: haría falta una clave secreta y tokens de sesión reales.

## Parte 8: el ciclo de vida de una petición

No hay ningún paquete que instalar: todo viene de NestJS (y de RxJS, que ya está).

**Lo que aportan los tests.** Como en la parte 7: sus propios secretos (`JWT_SECRET`, `JWT_REFRESH_SECRET`), `THROTTLE_ACTIF=false`, cuentas registradas y con sesión iniciada a través de tus rutas, convertidas en `vendeur` o `admin` con un `UPDATE` SQL. Las tiendas, productos y variantes se crean directamente con tus entidades; los pedidos pasan por `POST /api/commandes`; el estado de un pedido (8.7) se cambia en SQL, como en el curso. El campo interno del 8.11 puede llamarse como quieras: es la columna de `Produit` que se suma a las de las partes 3 a 7.

**`{ data }` (8.13).** Una vez puesto tu interceptor global, los tests de la parte 8 leen `body.data`; antes, `body`: funcionan en los dos casos. Los errores, en cambio, conservan el formato del filtro (8.14).

**Tus tests se juzgan**, como en la parte 6, cuando el curso dice exactamente qué probar: los del identificador de petición (8.4) y del formato de error (8.14), en tus archivos `test/**/*.e2e-spec.ts` que hablan de `X-Request-Id`; los de tu guard de estado (8.10), de tu interceptor del campo interno (8.11) y de tu filtro (8.16), en `src/**/*.spec.ts`. Deben pasar, y luego caer cuando se introduce un bug a propósito en tu clase (un identificador dudoso reutilizado, un rechazo sin el estado en el mensaje, una ruta no decorada rechazada, un identificador absurdo enviado a la base, el campo interno visible para todos o borrado de la respuesta original, un secreto en el `500`, un `4xx` registrado…). El guard y el interceptor se localizan en tus rutas (`POST /api/commandes/:id/expedier`, `GET /api/produits` y `GET /api/produits/:id`): su nombre y su archivo son libres. Las variables que tu `.env.test` no da (`JWT_SECRET`…) se aportan. Los tests del orden del ciclo de vida (8.1 a 8.3) y del registro (8.5) no se juzgan: ejecútalos tú mismo.

**Lo que ya no pasa.** Después del 8.13, casi todos los tests de la parte 7 (y los de las partes 5 y 6 que arrancan tu aplicación) caen: leen `body.id` o `body.accessToken`, que ahora están en `body.data`. Es justo el objetivo del ejercicio; lanza `npm run test:partie-8`. Después del 8.15, el mensaje de un `409` ya no es el de tu servicio (`Cette ressource existe déjà`). Los tests de la parte 6 que juzgan tus tests unitarios (6.1 a 6.6, 6.15, 6.16) siguen en verde. La solución de la parte 8 solo se comprueba con los tests de la parte 8; sus propios tests e2e (en `solutions/partie-8/test/`) se han adaptado a `{ data }`.

## Parte 9: diseñar una API limpia

`@nestjs/swagger` ya está en el `package.json`: basta con `npm install`.

**Lo que aportan los tests.** Como en las partes 7 y 8: sus secretos, cuentas con sesión iniciada a través de tus rutas, productos, vendedores y variantes creados con tus entidades, pedidos hechos con `POST /api/commandes`. Cada archivo parte de una base vacía y crea en ella su propio juego de datos (25 productos para la paginación, una clasificación hecha a mano para el 9.12…): no suponen ningún dato de partida. La documentación se lee en el documento que **devuelve** tu `configurerSwagger(app)` (si no, en `/docs-json`); `main.ts` se lanza una vez, para comprobar que publica `/docs`. El versionado debe activarse en `configurerApp` (los tests lo llaman, igual que `main.ts`).

**`{ data }` (8.13) y las páginas.** La solución de la parte 9 conserva el interceptor global del 8.13: así que `GET /v2/api/produits` responde `{ "data": { "donnees": [...], "meta": {...} } }`, y el cursor `{ "data": { "donnees", "curseurSuivant" } }`. Los tests leen `body.data` cuando la respuesta está envuelta, `body` si no: las dos cosas funcionan. El curso, en cambio, escribe sus tests sin envoltorio (`r.body.donnees`): es la aplicación Hombres Lobo, que no tiene 8.13. La solución también documenta ese envoltorio: `ApiPage` describe `{ data: { donnees, meta } }` (lo pide el enunciado del 9.7); los tests aceptan la documentación con o sin `data`. Los errores no se envuelven (formato del 8.14, más `champs` en el 9.13). Otro efecto secundario: el interceptor del campo interno (8.11) recibe ahora una página, no un array; la solución le enseña a ocultar `prixAchat` en `donnees` (el curso no lo dice, y los tests de la parte 9 no lo comprueban).

**El precio «en céntimos».** Los enunciados 9.2 y 9.10 hablan de precios en céntimos, pero la marketplace guarda sus precios en euros desde la parte 5 (columna `numeric`, devuelta como texto: `"30.00"`). La solución mantiene los euros en la base y lee `prixMin`/`prixMax` en céntimos (`p.prix * 100 >= :prixMin`); los tests también aceptan límites leídos en euros. El tipo del precio en `ProduitReponseDto` no se comprueba.

**Lo que es libre.** Los nombres de los campos de la clasificación (9.12): solo `rang` es obligatorio; la facturación puede ser un número o un texto, el vendedor puede aparecer por su nombre o por su identificador; el criterio de desempate es el tuyo, solo debe dar siempre el mismo orden. Las tres rutas que llevan `@ApiErreurs` (9.14). El orden por defecto de la v2: el test del duplicado (9.9) usa `?tri=id&ordre=desc` si tu lista no va ya del más reciente al más antiguo. El filtro de productos activos solo se comprueba en `GET /v2/api/produits`.

**La búsqueda** (`?recherche=`, sección d del curso) no la pide ningún ejercicio: sus tests (`%` y `_` escapados) se ignoran (*skipped*) mientras `GET /v2/api/produits` rechace ese parámetro.

**Tu test del contrato (9.15) se juzga**, como en las partes 6 y 8: tus archivos `test/**/*.e2e-spec.ts` que llaman a `toMatchFileSnapshot` se lanzan en una copia de tu proyecto, con `CI=true` (un archivo de referencia ausente hace fallar el test en lugar de crearse): deben pasar con el archivo que has **subido con commit**, y luego caer cuando se renombra el primer campo de tu `ProduitReponseDto` en la documentación (la mutación cambia los metadatos de `@ApiProperty` de la clase cargada, nunca tu archivo). Un test que solo congela una parte del documento (`document.info`) no resiste. Si tu documento ha cambiado a propósito, vuelve a lanzar tus tests e2e con `-u` y haz commit del archivo.

**Lo que ya no pasa.** Nada nuevo respecto a la parte 8: los tests de las partes 6 y 7 que caían después del 8.13 siguen cayendo, los demás siguen en verde. El test del 8.14 que compara las claves de una validación fallida acepta el `champs` del 9.13 (y solo en un `400`): `npm run test:partie-8` sigue en verde con la solución de la parte 9. La solución de la parte 9 solo se comprueba con los tests de la parte 9; sus propios tests (`solutions/partie-9/test/`, incluido `openapi.snapshot.json`) también pasan.

## Parte 10: puesta en producción

`@nestjs/terminus`, `ioredis` y `yaml` (para leer tus archivos YAML en los tests) ya están en el `package.json`: basta con `npm install`. Necesitas **la base y Redis**: `docker compose up -d` (el `compose.yaml` del repositorio arranca ahora `db` y `redis`). Una vez completado tu `compose.yaml` en el 10.7, Compose lee tu `.env` para `${JWT_SECRET:?…}` y las demás variables obligatorias, incluso para `docker compose up -d db redis`: mantenlas en tu `.env`.

**Tres maneras de comprobar tus ejercicios.**

1. **Tu aplicación, arrancada por los tests** como en las partes 7 a 9 (sus secretos, la base de test y el Redis de los tests): la validación del entorno (llamada directamente), `data-source.ts` cargado sin `.env`, `RedisThrottlerStorage` sobre el Redis real, los contadores que sobreviven a un reinicio, `/sante/pret` con la base cerrada (`destroy()`, como el curso) y luego Redis desconectado, `trust proxy` (`X-Forwarded-For`), `creerLogger` y los parámetros del registro.
2. **Tu aplicación compilada**, lanzada como en producción: `nest build` en una copia de tu proyecto (tu `dist/` no se toca), y luego `node dist/main.js` en un proceso aparte, con `NODE_ENV=production` y **ningún archivo `.env`**. Ahí los tests comprueban la negativa a arrancar (código `1`, el mensaje que nombra las variables, `NODE_ENV=prod` rechazado), `/docs` en `404`, los registros JSON (`params.requeteId`…), `npx typeorm migration:show -d dist/data-source.js` sin `.env`, y el apagado limpio: un `SIGTERM` enviado durante `GET /api/demo/longue` debe dejar que la petición termine en `200`. Fuera de un contenedor, NestJS se reenvía la señal una vez acabadas las peticiones: el proceso termina por ese `SIGTERM` (o con el código `0`), es normal. Si tu proyecto no compila, estos tests lo dicen primero.
3. **Tus archivos de despliegue**, leídos sin ejecutar nada: `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml` y `.github/workflows/*.yml`. Los nombres de tus servicios son libres: la base es el servicio cuya imagen es PostgreSQL, Redis aquel cuya imagen es Redis, las migraciones aquel cuyo comando contiene `migration:run`, la API el servicio restante. Para el workflow, el «job de los tests» es el que lanza `npm test` (o `npm run test:partie-…`).

**Docker, de verdad (opcional).** `docker.spec.ts` construye tu imagen (`docker build`, de uno a tres minutos), comprueba `id` (no root), `ls -a` (solo `dist`, `node_modules`, `package.json`), el código `1` sin variables, `docker image inspect` (solo `NODE_ENV=production`), la presencia de la CLI de TypeORM y la ausencia de la de NestJS, y luego valida tus archivos con `docker compose config` (sin lanzar nada). La imagen de test se borra al final, no se sube nada. Estos tests se **ignoran** (*skipped*) si `docker info` no responde, en una CI (variables `CI` o `GITHUB_ACTIONS`: nunca se ejecutan en GitHub), o con `TESTS_DOCKER=0`; `TESTS_DOCKER=1` los fuerza.

**Tus tests se juzgan**, como en las partes 6, 8 y 9: tu test de `validerEnvironnement` (10.1: conversión de `NOMBRE_MAX_PRODUITS`, `DB_HOST` obligatorio, `NODE_ENV (isIn)`), tu `src/journal.spec.ts` (10.11: texto en producción, parámetros o contexto perdidos, `debug` escrito en producción, JSON en desarrollo), tus archivos e2e que hablan de `/sante/pret` (10.10: «listo» siempre en `200`, `503` sin el informe, «vivo» que comprueba la base, `X-Request-Id` en `/sante/pret`) y de `X-Forwarded-For` (10.15: `trust proxy` desactivado). Tu archivo de los abusos (cualquier archivo e2e que escriba `THROTTLE_ACTIF = 'true'`) se lanza **dos veces seguidas**: sin `flushdb()` antes de cada test, la segunda vez falla (10.8). `REDIS_HOST` y `REDIS_PORT` vienen impuestos (como `DB_*`); el resto viene de tu `.env.test`, o se aporta si falta ahí.

**Redis se vacía.** Como el `beforeEach` del curso, los tests que reactivan la limitación vacían el Redis de los tests (`FLUSHDB`): no guardes nada importante en él. El test de los abusos de la parte 7 también lo vacía, si responde (si no, los contadores todavía estaban en memoria).

**Lo que te queda por hacer a ti.** Quitar `reflect-metadata` y anotar el error (10.1); la versión sin `@IsIn` y `curl -i` (10.2); el error `ENOENT` antes de la corrección (10.3); `docker build`, los tamaños de `docker images` y la versión ingenua (10.4); `CACHED`, los tiempos y el tamaño del contexto (10.5); `Dockerfile.fuite`, `docker history`, `docker rmi` y `npm run migration:run` en la imagen (10.6); todo lo que se lanza con `docker compose`: `ps`, `\dt`, `No migrations are pending` (10.7), el `429` después de `docker compose restart api` (10.8), las tres caídas y el desfase horario (10.9), el estado `healthy`/`unhealthy` (10.10), `docker compose logs api | grep` (10.11), `docker compose stop`, `-t 2` y los códigos de salida (10.12); la corrección del test del 8.5 (10.11, no juzgada); el push, la pestaña Actions, actionlint y la migración defectuosa (10.13); la pestaña Packages, `docker pull`, `id` y la pull request (10.14); `pull`/`up -d` de `compose.prod.yaml` y `curl http://127.0.0.1:3000/sante/pret` (10.15).

**La CI de tu fork.** El workflow del repositorio arranca ahora un Redis en sus dos jobs (`REDIS_HOST: localhost`). En el 10.13, le añades `npm run build` y las migraciones antes de los tests. En el 10.14, tu job `image` depende (`needs`) del job de los tests: pero `npm test` lanza **todas** las partes, incluidas las que ya no pueden pasar con tu código final, y el job `exercices` tiene `continue-on-error: true`. Por eso la solución de la parte 10 lanza `npm run test:partie-10` en ese job, sin `continue-on-error`, para que `needs` tenga sentido. También añade la migración de `ProfilClerk` (bonus 7.25), que `migration:generate --check` exige: los tests e2e creaban la tabla con `synchronize`, ninguna migración la había creado nunca.

**Lo que ya no pasa.** Nada nuevo para las partes 8 y 9: sus tests pasan con la solución de la parte 10. Los de las partes 3 a 7 que ya caían con la solución de la parte 9 siguen cayendo, y solo ellos. La solución de la parte 10 solo se comprueba con los tests de la parte 10; sus propios tests (`solutions/partie-10/test/`, incluido el archivo de referencia del contrato, actualizado con `/sante/pret` y `/api/demo/longue`) también pasan.

## Parte 11: para ir más lejos

Los paquetes de la parte 11 ya están en el `package.json`: `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io-client` (para los tests), `@nestjs/bullmq`, `bullmq`, `@socket.io/redis-adapter` y, para el bonus e, `stripe`. Basta con `npm install` (npm puede mostrar un aviso `allow-scripts` para `msgpackr-extract`, un acelerador opcional de BullMQ: sin él, BullMQ funciona igualmente). Necesitas **la base y Redis** (`docker compose up -d`), como en la parte 10.

**Lo que aportan los tests.** Como desde la parte 7: sus secretos, cuentas registradas y con sesión iniciada a través de tus rutas, convertidas en `vendeur` o `admin` en SQL, tiendas, productos y variantes creados con tus entidades, pedidos hechos con `POST /api/commandes` (con el token del comprador). Además: `DELAI_PAIEMENT_MS=3600000` (ningún pedido caduca durante un test, salvo en los que fijan 200 ms, 5 s o 0), y `WEBHOOK_SECRET`, el secreto con el que firman sus entregas. Tu aplicación se crea con `rawBody: true`, como el curso hace repetir a los tests (11.13), y luego escucha en un **puerto libre**: clientes `socket.io-client` reales se conectan a ella, por WebSocket, con `io(url, { auth: { jeton } })` (el token también está en `auth.token` y en la cabecera `Authorization`, si lo lees ahí). Por tanto, tu gateway debe instalarse en el servidor de la API (`@WebSocketGateway()` sin número de puerto; se acepta un `namespace`), y `RedisIoAdapter` debe conectarse en `configurerApp` (11.9), donde lo encuentran los tests.

**Esperas, nunca retrasos al azar.** Un evento esperado tiene de 3 a 5 segundos para llegar; pasado ese tiempo, el mensaje dice cuál falta y por qué. Para comprobar que un cliente no recibe **nada**, el test hace que tu servidor envíe un último mensaje a ese cliente y espera a que llegue: como socket.io entrega en orden, todo lo que tu código emitió antes ya está ahí (es el ida y vuelta del curso, hecho del lado del servidor). Los jobs se esperan en Redis (`QueueEvents`), sea cual sea el worker o la instancia que los procese. Tus colas se localizan en tu aplicación, **sean cuales sean sus nombres**, y se vacían (`obliterate`) antes de cada test: no guardes nada en ellas. Para ejecutar una caducidad sin esperar una hora, el test adelanta el job (`job.promote()`).

**El reinicio (11.9).** En test, tu aplicación vacía la base en cada arranque (`dropSchema`, 6.12): el pedido de la caducidad desaparecería con ella, y el job devolvería `'ignoré'`. Por eso el test vuelve a meter en la base el pedido y su comprador, tal como estaban, después del arranque de la nueva aplicación y antes de la hora del job. Antes comprueba, con la aplicación detenida, que el job sigue esperando en Redis. Para las dos instancias, las dos aplicaciones corren en el mismo proceso; el worker de la primera se pone en pausa (`worker.pause()`).

**Lo que es libre.** La forma de `produit` en `commande:creee` (el nombre, el identificador, o un objeto que lleve uno u otro); los elementos del acuse del 11.6 (`commandeId` o `id`, y sus `lignes`); los nombres de tus colas y de tus archivos; el nombre de la relación `Commande` → `Compte` (11.5); el campo que lleva el motivo de una importación fallida (11.11: el test busca `job.failedReason` en la respuesta); la respuesta a un pedido desconocido (11.15: un `200` o un `4xx`, nunca un `500`). Las respuestas HTTP pueden estar envueltas (`{ data }`, 8.13) o no.

**Los bonus.** Los tests de las colas de tareas (`bonus-imports.spec.ts`) se ignoran (*skipped*) mientras ninguna ruta de `src/` contenga `imports`; los de los webhooks (`bonus-webhooks.spec.ts`), mientras ningún archivo importe `stripe`. Para hacer fallar **una** escritura (el tercer producto del 11.11, el pago del 11.15), el test provoca una caída en el propio PostgreSQL (un trigger, retirado después): tu código no se toca, sea cual sea la forma en que escribe (repositorio, transacción, `vi.spyOn` del curso). Ninguna cuenta de Stripe: el test firma las entregas con `generateTestHeaderString`, una de ellas escrita con espacios (solo el cuerpo **en bruto** tiene la firma correcta). `main.ts` se lanza una vez, para comprobar su `rawBody: true`.

**Lo que te queda por hacer a ti.** Las interfaces tipadas (11.1: nada se comprueba en ejecución); la prueba sin filtro, el error del test y el contenido del evento `exception` (11.2); quitar la línea `getType() !== 'http'`, luego la opción `cors`, y anotar lo que pasa (11.3); quitar el filtrado de las líneas y ver caer **tu** test (11.5); el identificador `expiration:12` y su error (11.7); lo que responde `file.remove(…)` para un identificador desconocido, y por qué `getJob` (11.8); el error de tu test sin adaptador (11.9); tu frase sobre `removeOnComplete` (11.12); el mensaje sin `rawBody`, el estado de la segunda entrega sin deduplicación (11.13, 11.14); tu frase sobre el pedido desconocido (11.15). **Tus propios tests** (el curso los pide en cada ejercicio) no se juzgan en esta parte: escríbelos de todos modos, los de la solución (`solutions/partie-11/test/`) pueden inspirarte.

**El guard global.** La corrección de la sección a (`if (contexte.getType() !== 'http') return true;` al principio de tu `AuthGuard`) es imprescindible: sin ella, cada evento del gateway falla en el guard. Tiene un efecto secundario que debes conocer: una petición GraphQL (bonus de la parte 5) tampoco es `http` (`getType()` vale `'graphql'`); ahora pasa el guard **sin token**. La solución conserva este comportamiento del curso; si mantienes el bonus GraphQL, trata ese contexto aparte.

**Lo que ya no pasa.** Nada nuevo: con la solución de la parte 11, los tests de las partes 8, 9 y 10 pasan todos, y los de las partes 3 a 7 que ya caían con la solución de la parte 10 siguen cayendo, y solo ellos. Tres trampas, para tu código:

- si tu validación del entorno **exige** `DELAI_PAIEMENT_MS` o `WEBHOOK_SECRET`, caen los tests del 10.1, que la llaman con un entorno completo… de la parte 10. Da un valor por defecto al retraso, y lee el secreto con `getOrThrow` en el momento de usarlo, como el curso (los demás tests aportan estas dos variables);
- `configurerApp` ahora lee la configuración (la dirección de Redis, para `RedisIoAdapter`): un test e2e que monta un pequeño módulo sin `ConfigModule` (el `test/prix.e2e-spec.ts` de la parte 6) ya no puede llamarlo. Añade `ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })` a ese módulo, como la solución;
- el adaptador del curso cierra sus conexiones Redis con `quit()`, incluso cuando todavía se están abriendo (una aplicación detenida justo después de arrancar, lo que hacen muchos tests): las suscripciones pendientes se rechazan (`Unhandled Rejection: Connection is closed.`), y Vitest cuenta esos errores en contra de tus tests, incluidos los que juzgan las partes 9 y 10. La solución espera a que cada conexión haya terminado de abrirse antes de cerrarla (`redis-io.adapter.ts`); los tests de la parte 11, por su parte, esperan a que el adaptador esté listo antes de continuar.

La solución de la parte 11 solo se comprueba con los tests de la parte 11, y su workflow lanza `npm run test:partie-11`. Sus propios tests (`solutions/partie-11/test/`) también pasan: el archivo de referencia del contrato se ha actualizado con las rutas de importación (el webhook, al que llama el proveedor, se excluye de la documentación con `@ApiExcludeController()`). Dos diferencias con el código del curso, señaladas en un comentario: `marquerPayee(id, base?)` acepta el gestor de la transacción del webhook (11.14), para que el pago y la nota del evento se anulen juntos; y el cierre del adaptador, explicado arriba. En sus tests, `DELAI_PAIEMENT_MS` se lee una vez, al cargar `AppModule`: por eso los tests de los temporizadores adelantan los jobs con `job.promote()` en lugar de cambiar el retraso.

Las demás partes irán llegando a medida que se redacte el curso.
