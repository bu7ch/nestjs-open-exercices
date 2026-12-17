# NestJS Open · 연습 문제

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **한국어** · [简体中文](README.zh.md)

[NestJS Open](https://github.com/bu7ch/nestjs-open) 강좌의 연습 문제 저장소예요. 여기서 연습 문제를 풀어요. 파트 1과 2의 작은 파일부터 시작해서, 파트 3부터는 여러분의 **마켓플레이스**를 만들어요. 각 연습 문제를 통과했는지는 테스트가 알려 줘요.

## 시작하기

1. 이 저장소를 **Fork**하고(GitHub의 *Fork* 버튼), fork한 저장소를 clone해요.
2. 설치하고 실행해요.

   ```bash
   npm install
   npm run start:dev
   ```

3. 강좌의 한 파트에 있는 연습 문제를 풀어요. 처음 두 파트는 `partie-1/`과 `partie-2/`에서, 그다음부터는 `src/`에서 풀어요.
4. 확인해요.

   ```bash
   npm run test:partie-1   # 파트 1의 연습 문제 (partie-1/ 안)
   npm run test:partie-2   # 파트 2의 연습 문제 (partie-2/ 안. 3000번 포트가 비어 있어야 해요)
   npm run test:partie-3   # 파트 3의 연습 문제
   npm run test:partie-4   # 파트 4의 연습 문제
   npm run test:partie-5   # 파트 5의 연습 문제 (데이터베이스 실행 중)
   npm run test:partie-6   # 파트 6의 연습 문제 (직접 작성한 테스트, 데이터베이스 실행 중)
   npm run test:partie-7   # 파트 7의 연습 문제 (인증, 데이터베이스 실행 중)
   npm run test:partie-8   # 파트 8의 연습 문제 (요청의 생명 주기, 데이터베이스 실행 중)
   npm run test:partie-9   # 파트 9의 연습 문제 (깔끔한 API 설계하기, 데이터베이스 실행 중)
   npm run test:partie-10  # 파트 10의 연습 문제 (프로덕션 배포, 데이터베이스와 Redis 모두 실행 중)
   npm run test:partie-11  # 파트 11의 연습 문제 (실시간, 작업 큐, 웹훅. 데이터베이스와 Redis 모두)
   npm test                # 모든 파트
   ```

   연습 문제 하나만, 번호로 확인할 수도 있어요.

   ```bash
   npm run exo 5.7
   ```

   그 연습 문제를 확인하는 테스트가 없으면 명령이 그렇다고 알려 주고, 테스트가 있는 연습 문제 목록을 보여 줘요.

실패한 테스트는 자기가 **어떤 연습 문제**를 확인하는지(`3.6 · …`), 그리고 대개 무엇이 빠졌는지 알려 줘요. 처음에는 전부 빨간색이에요. 정상이에요.

`push`할 때마다 GitHub Actions가 여러분의 fork에서 같은 테스트를 실행해요(*Actions* 탭). `exercices` 작업은 선택 사항이에요. 다 끝내기 전까지는 빨간색이어도 괜찮아요.

## 다른 파트에서 시작하기

각 파트는 앞 파트 위에 쌓여요. 막혔거나 앞 파트를 이미 알고 있다면, 바로 앞 파트의 해답에서 시작할 수 있어요.

```bash
npm run reprendre 6    # 파트 5의 해답을 가지고 파트 6을 시작해요
```

- `src/`와 `test/`는 **통째로 교체돼요**. 해답의 다른 파일(`Dockerfile`, `compose.yaml`…)은 여러분의 파일 위에 복사돼요.
- Git에 저장하지 않은 작업(`git commit`)이 있으면 명령이 시작을 거부해요. 그래서 예전 코드는 언제든 되찾을 수 있어요.
- 해답을 내려받으니 인터넷이 필요해요. `.env`, 데이터베이스, `bonus-nba/`는 건드리지 않아요. `.env`에 빠진 변수와, 테이블을 만드는 명령을 보여 줘요.
- 데이터베이스에 예전 시도의 테이블이 이미 있으면 마이그레이션이 실패해요. `docker compose down -v`는 데이터베이스와 **그 안의 모든 데이터**를 지우고, `docker compose up -d`는 빈 데이터베이스를 새로 만들어요.

## 테스트가 확인하는 것(과 확인하지 않는 것)

- **동작**을 확인해요(URL, 상태 코드, 돌려주는 데이터, 검증 메시지). 그리고 강좌가 요구하는 구조 몇 가지도 확인해요(`ProduitsModule`, `ProduitsService`…, `npx nest g`가 만드는 위치에 있는지).
- 파트 4부터는 `main.ts`를 실행해서(그 안의 `ValidationPipe`와 `ConfigService`까지) 애플리케이션을 **실제처럼** 시작해요. 파트 6에서 `configurerApp`을 작성한 뒤에는 그것을 써요.
- **`.env`는 절대 읽지 않아요**. 테스트마다 필요한 변수를 직접 넣어요(`PORT`, `NOMBRE_MAX_PRODUITS`, `DB_*`, `JWT_SECRET`, `REDIS_*`…). `.env`는 `npm run start:dev`용으로 두세요.
- 파트 9에서 `src/configurer-swagger.ts`가 있으면, `configurerApp` 다음, `app.init()` **전에** 호출돼요(강좌와 같아요).
- "직접 하는" 연습 문제는 확인하지 않아요. 설치하기, 포트 바꾸기, 오류를 읽으려고 일부러 주입을 망가뜨리기 같은 것이에요. 이런 연습 문제는 사이트에서 직접 체크하세요.
- 코드 스타일은 평가하지 않아요.

## 데이터베이스 (파트 5부터)

저장소에 `compose.yaml`이 들어 있어요. 사용자, 비밀번호, 데이터베이스가 모두 `marketplace`인 PostgreSQL 16이에요(`.env`에 적는 데이터베이스로, `npm run start:dev`, 마이그레이션, `npm run seed`에 써요). 여기에 두 번째 데이터베이스 **`marketplace_test`** 도 있어요. 테스트 전용이고, 처음 시작할 때 `docker/initdb/`가 만들어요.

```bash
docker compose up -d      # 또는: podman compose up -d
```

강좌가 연습 문제 5.1에서 작성하게 하는 파일이에요(거기서는 이름이 `docker-compose.yml`이에요). 읽어 보되 두 번째 파일은 만들지 마세요. Docker는 `compose.yaml`을 먼저 써요. `docker/initdb/`가 추가되기 전에 볼륨이 이미 있었다면(그러면 테스트용 데이터베이스가 만들어지지 않아요), 직접 만드세요.

```bash
docker compose exec db psql -U marketplace -d marketplace -c 'CREATE DATABASE marketplace_test;'
```

파트 10부터는 같은 `compose.yaml`이 **Redis**도 시작해요(`redis:7-alpine`, 6379번 포트). 파트 10의 테스트는 `REDIS_HOST=localhost`와 `REDIS_PORT=6379`로 접속해요(`vitest.config.ts`에 정해져 있고, 바꿀 수 있어요: `REDIS_PORT=56379 npm test`). 데이터베이스 컨테이너가 이미 돌고 있다면 `docker compose up -d redis`면 충분해요.

테스트는 `DB_HOST=localhost`, `DB_PORT=5432`, `DB_USER=marketplace`, `DB_PASSWORD=marketplace`, `DB_NAME=marketplace_test`로 접속해요(`vitest.config.ts`에 정해져 있고, 바꿀 수 있어요: `DB_PORT=55432 npm test`). 테스트는 **이름이 `_test`로 끝나지 않는 데이터베이스는 모두 거부해요**. 그 안의 테이블을 지우기 때문이에요. 테스트 파일마다 엔티티를 바탕으로 새로 만든 빈 테이블에서 다시 시작해요. 마이그레이션(5.14~5.16)은 따로 테스트해요. 비운 데이터베이스에서 마이그레이션을 실행해 봐요. PostgreSQL이 응답하지 않으면 `docker compose up -d`를 실행하라는 메시지가 나와요.

애플리케이션을 데이터베이스에 연결하고 나면(파트 5), 파트 3과 4의 테스트는 여러분의 코드에서 더는 통과할 수 없어요. 이 테스트들은 시작하자마자 메모리에 상품이 있고, `categories()` 메서드가 동기 메서드이길 기대하거든요. 정상이에요. `npm test`가 아니라 `npm run test:partie-5`를 실행하세요. 해답도 마찬가지예요. 각 해답은 자기 파트의 테스트로만 확인해요.

마찬가지로 파트 6(섹션 d) 이후에는 파트 5의 테스트 네 개가 여러분의 코드에서 더는 통과하지 않아요. 의도된 거예요. 테스트할 때 애플리케이션은 시작할 때마다 데이터베이스를 비우고(`dropSchema`) `synchronize`로 다시 만들어요(5.14는 `synchronize: false`를 기대하고, 테스트 세 개는 애플리케이션을 다시 시작한 뒤 데이터가 남아 있길 기대해요).

## 해답

해답은 이 브랜치에 없어요. 우연히 보게 되지 않도록 강좌 저장소의 `solutions` 브랜치에 있어요. 어떤 파트의 해답을 보려면, 먼저 직접 해 본 **다음에**:

```bash
npm run solution 5     # solutions/partie-5/에 복사해요. 여러분의 코드는 건드리지 않아요
```

`solutions/` 폴더는 Git이 무시해요. 언제든 지워도 돼요. `solutions/partie-N/src`에 파트 N의 해답이 있어요(처음 두 파트는 `solutions/partie-1/partie-1`과 `solutions/partie-2/partie-2`). 해답의 쓰임은 두 가지예요. 연습 문제를 풀 수 있다는 것을 증명하고(GitHub Actions가 각 해답이 자기 테스트를 통과하는지 확인해요), 직접 해 본 **다음에** 막힌 곳을 풀어 줘요. 각 해답은 `src/`를 통째로 복사한 거예요. 파트 4의 해답은 파트 3의 해답을 이어받아요. 파트 6부터는 `src/` 밖에서 작성하는 것도 들어 있어요. `test/`, `.env.test`, `vitest.config.unit.ts`, `vitest.config.e2e.ts`, 그리고 파트 10에서는 `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml`, `.github/workflows/ci.yml`이에요. 파트 8부터 해답의 테스트용 변수는 `.env.test`가 아니라 `vitest.config.e2e.ts`에 있어요.

```bash
npm run verifier:solutions      # 모든 해답
npm run verifier:solutions 3    # 파트 3만
```

## 다루는 파트

| 파트 | 테스트로 확인하는 연습 문제 | 확인하는 보너스 | 직접 확인할 것 |
|---|---|---|---|
| 1 · JavaScript와 TypeScript | 1.1~1.5 (`decrire`, `ajouterJoueur`와 `main.mjs`, `compterVotes`, `attendre`, `attendreEnParallele`), 1.6과 1.7 (`chargerJoueur`, `chargerJoueurPromesse`, `chargerJoueurAvecRepli`), 1.8\~1.11 (`types.ts` 컴파일, `phaseSuivante('matin')` 거부), 1.12\~1.14 (`Joueur`, `@Journal()`, `@Horodate()`) | — | `main.mjs`(1.2)와 `.then()`(1.4)의 출력 |
| 2 · Node.js와 첫 서버 | 2.1~2.4 (`partie-2/serveur.mjs`, 그대로 실행), 2.5와 2.7 (`package.json`: `type`, `start`, `dev`), 2.8\~2.14 (`partie-2/projet/serveur.js`: Express 라우트, 필터, 로그, `x-pseudo`, 404) | — | 2.6(질문), `npm run dev`의 재시작(2.7) |
| 3 · 첫 NestJS 서버 | 3.4~3.11 (상품, 카테고리, 모듈, 서비스) | — | 3.1\~3.3, 3.12 |
| 4 · 데이터 검증하기 | 4.1, 4.2, 4.4~4.13 (DTO, class-validator, 파이프, `.env`와 `ConfigService`) | 4.14\~4.16 (Joi, Zod), 4.17\~4.22 (NBA 프로젝트) | 4.3. 4.13의 정확한 메시지. `z.infer`(4.15)와 Zod 파이프를 라우트에 연결하기(4.16) |
| 5 · 데이터베이스 | 5.1 (TypeORM 연결), 5.3~5.18 (엔티티, 리포지토리, 관계, cascade, `409`, 마이그레이션, 테스트 데이터) | 5.22\~5.24 (GraphQL) | 5.1 (Docker/Podman, `.env`), 5.2. `\dt`/`\d`/`psql`로 관찰하기. 5.13의 SQL 오류(`varianteId` 999). `package.json`의 `migration:*`와 `seed` 스크립트, 5.16의 `migration:show`와 `synchronize` 실험. `@InputType`의 두 번째 필드(5.24). 5.19\~5.21 (Prisma) |
| 6 · API 테스트하기 | 6.1~6.6, 6.9, 6.11\~6.16 (직접 작성한 단위 테스트, 테스트 더블, E2E, 테스트용 데이터베이스, 커버리지: 아래 참고) | — | 6.7, 6.8, 6.10 (일부러 망가뜨리고 오류 적기). "실패하는 걸 확인하기"(6.1, 6.3). 6.11의 `curl`과 `v1` 접두사. `\dt`와 `DB_NAME=marketplace npm run test:e2e` (6.12). "어떤 테스트가 실패하는지 적기"와 다섯 번의 실행(6.14). 퍼센트와 HTML 리포트(6.15). 게으른 테스트와 100으로 올린 기준값(6.16) |
| 7 · 인증 | 7.2 (`Compte` 엔티티, 마이그레이션), 7.4~7.6 (회원 가입, argon2, `409`, 로그인, JWT, `Identifiants invalides`, 가짜 해시), 7.8\~7.10 (전역 가드, `@Public()`, 거부되는 토큰, `GET /api/auth/moi`), 7.12\~7.14 (역할, 가드의 순서, 상품의 소유권), 7.15\~7.17 (refresh token, 교체, 재사용, 로그아웃, `jwtid`), 7.18\~7.20 (throttler, `THROTTLE_ACTIF`, helmet, CORS) | 7.21, 7.22 (Passport), 7.25 (Clerk, 테스트가 만든 키 사용) | 7.1, 7.3, 7.7 (애플리케이션 밖의 스크립트). `\d comptes`(7.2), 손으로 디코딩하기(7.5), 시간 측정(7.6). **직접 작성한 테스트**(7.4의 단위 테스트, 7.10, 7.12, 7.16, 7.18, 7.20의 E2E 테스트)와 파트 6 테스트 고치기(7.8). 일부러 망가뜨리고 적기: 7.11, 7.13, 7.17, 7.19의 횟수 세기. 7.17의 두 세션. `curl -i` (7.20). 7.23, 7.24, 7.26 |
| 8 · 요청의 생명 주기 | 8.4 (`RequeteIdMiddleware`, `X-Request-Id`), 8.6 (`/sante` 제외, `X-Serveur`), 8.7 (주문 상태, 마이그레이션, `@StatutRequis`, `POST /api/commandes/:id/expedier`), 8.8 (`GET /api/vendeurs/:vendeurId/commandes`는 소유자와 관리자만), 8.9 (말이 안 되는 식별자에 `400` 응답), 8.11 (내부 필드 숨기기), 8.12 (`DelaiMaximalInterceptor`), 8.13 (`{ data }`), 8.14~8.16 (`ToutesExceptionsFilter`, SQL 코드의 `409`, 아무것도 드러내지 않는 `500`). 8.4, 8.10, 8.11, 8.14, 8.16의 **직접 작성한 테스트**, 뮤테이션으로 평가 | — | 8.1\~8.3 (생명 주기의 순서를 확인하는 직접 작성한 테스트). 8.5 (로그와 스무 번 정도의 실행). 8.9의 "일부러 망가뜨리기". 8.12의 데모 라우트와 그 의미. 8.13에서 실패하는 테스트. 8.15에서 바꾼 메시지. 8.16에서 `vi.restoreAllMocks()`를 빠뜨렸을 때. 8.6의 *함수형* 미들웨어(헤더만 확인해요) |
| 9 · 깔끔한 API 설계하기 | 9.1 (`configurerSwagger`: 제목, 설명, `addBearerAuth`, 라우트, 토큰 없이 열리는 `/docs`와 `/docs-json`, `main.ts`에서 호출), 9.2 (설명이 붙은 `ProduitReponseDto`, `@ApiOkResponse`, `@ApiTags`, `@Public()` 라우트를 뺀 곳의 `@ApiBearerAuth`), 9.4~9.6 (`VERSION_NEUTRAL`, `/v2`, `404`가 되는 `/v1`, `Deprecation`/`Sunset`, `deprecated`, 두 세계의 상세 정보), 9.7\~9.9 (페이지네이션, 범위, `meta`, `@Type`, `ApiExtraModels`, 커서, 추가 후 페이지의 중복), 9.10과 9.11 (필터, 필터를 적용한 합계, `prixMin`/`prixMax`, 판매 중인 상품, 허용 목록에 따른 정렬, 동점 처리), 9.12 (집계로 매긴 판매자 순위), 9.13 (`champs`), 9.14 (`ErreurDto`, `ApiErreurs`, 끊어진 참조 없음). 고정한 계약을 확인하는 **직접 작성한 테스트**(9.15), 뮤테이션으로 평가 | `%`와 `_`를 이스케이프한 검색(섹션 d, 연습 문제에서는 요구하지 않음) | `/docs`에서 Authorize와 실행해 보기(9.1). `@ApiProperty`가 없을 때 빈 스키마(9.2). 9.3 (문서를 확인하는 직접 작성한 테스트, `app.init()` 다음의 호출, `NODE_ENV` 정책). 9.4\~9.14의 **직접 작성한 테스트**. "메시지 적기"와 `ApiExtraModels` 없는 `/docs-json` (9.8, 9.14). 버리는 브랜치 `id DESC, (SELECT 1/0)`과 동점 처리 `if`가 없는 테스트(9.11). `-u`, diff, 호환성을 깨는 변경에 대한 문장(9.15) |
| 10 · 프로덕션 배포 | 10.1 (환경 변수 전체 검증, 한 줄짜리 메시지), 10.2 (시작 거부, 종료 코드 1. 프로덕션에서 `/docs`는 `404`), 10.3 (`.env` 없이 `data-source.ts`와 `migration:show`), 10.4~10.6 (멀티 스테이지 Dockerfile, root가 아닌 `USER`, `node`로 실행하는 `CMD`, `.dockerignore`, 레이어 순서, `ENV`/`ARG`에 비밀 값 없음), 10.7 (`compose.yaml`: 서비스, healthcheck, `depends_on`과 조건, 변수), 10.8 (Redis 검증, `RedisThrottlerStorage`, 재시작 후에도 남는 카운터), 10.10 (`/sante`와 `/sante/pret`, 데이터베이스나 Redis가 끊기면 503, `@SkipThrottle`, `sante{/*reste}` 제외), 10.11 (`creerLogger`, 미들웨어의 매개변수, 컴파일한 애플리케이션의 JSON 로그), 10.12 (`GET /api/demo/longue`, 요청을 끝까지 처리하게 하는 `SIGTERM`, `stop_grace_period`), 10.13과 10.14 (워크플로: 서비스, 빌드, 마이그레이션, `image` 작업, GHCR), 10.15 (`compose.prod.yaml`, `trust proxy`). 10.1, 10.10, 10.11, 10.15의 **직접 작성한 테스트**는 뮤테이션으로 평가, 남용 테스트 파일은 두 번 다시 실행(10.8) | — | "파트 10" 섹션 참고: 측정(크기, 시간, `CACHED`, 컨텍스트), `Dockerfile.fuite`와 `docker history`, `docker compose`로 실행하는 모든 것(10.7\~10.12), 10.9, push, Actions 탭, actionlint와 잘못된 마이그레이션(10.13), GHCR (10.14), `compose.prod.yaml` 실행(10.15) |
| 11 · 더 알아보기 | 11.1 (`vendeur:suivre`, `vendeur:<id>` 룸, 확인 응답 `{ ok: true }`, 해당 판매자에게만 가는 `commande:creee`), 11.2 (DTO, `ErreursWsFilter`: 검증 오류와 알 수 없는 판매자를 확인 응답에 담기), 11.3 (전역 가드가 게이트웨이를 통과시킴. 게이트웨이의 `cors`, `mechant.example` 거부), 11.4 (`Jeton manquant`, `Jeton invalide ou expiré`, 소유자나 관리자, 나머지에게는 아무것도 없음), 11.5 (각자 자기 줄만, `Commande` → 토큰에서 채운 구매자와 그 마이그레이션, `compte:<id>` 룸, 구매자에게만 가는 `commande:statut`), 11.6 (확인 응답으로 놓친 것 따라잡기, `disconnect()`/`connect()`와 진짜 연결 끊김), 11.7 (`DELAI_PAIEMENT_MS` 지연 시간의 지연 작업 `expiration` / `expiration-<id>`, `annulee`와 `ignoré`, `commande:statut`, 200 ms로 실제 실행), 11.8 (`marquerPayee`: `payee`, Redis에서 지운 작업), 11.9 (재시작 후에도 남는 작업. 두 인스턴스와 `RedisIoAdapter`) | 11.10~11.12 (CSV 가져오기: `202`, `GET /api/imports/:id`, 중복 없는 재시도, backoff, `UnrecoverableError`, 지문으로 만든 `jobId`), 11.13\~11.15 (서명된 웹훅: 원본 본문, `main.ts`의 `rawBody`, 틀리거나 없거나 오래됐거나 본문이 바뀐 서명에 `400`, 중복, 동시 전달, 장애 후 재전송, 알 수 없는 주문) | "파트 11" 섹션 참고: 타입을 지정한 인터페이스(11.1), "일부러 망가뜨리기" 실험과 거기서 적을 것(11.2, 11.3, 11.7, 11.8, 11.9, 11.13, 11.14), **직접 작성한 테스트**(평가하지 않음), 써야 할 문장(11.12, 11.15) |

파트 1과 2에서는 각 연습 문제를 문제에 적힌 파일에 `partie-1/`이나 `partie-2/` 아래에 작성하고, 문제가 요구하는 것을 **export**하세요. 테스트가 그것을 import해요. 파트 2의 테스트는 여러분처럼 `node`로 서버를 3000번 포트에서 실행해요. 테스트를 실행하기 전에 여러분의 서버는 멈추세요. Express는 이미 루트에 설치되어 있어요. `partie-2/projet/`에서 `npm install express`를 해도(2.8) 문제없어요.

파트 4에서 쓰는 `class-validator`, `class-transformer`, `@nestjs/config`, `joi`, `zod`는 이미 `package.json`에 있어요. `npm install`이면 충분해요.

**NBA 보너스 프로젝트**(4.17~4.22)는 별도의 프로젝트예요. `src/`가 아니라 `bonus-nba/src/` 폴더에 작성하세요(자체 `main.ts`와 `app.module.ts`, `equipes/`, `joueurs/`… 포함). 저장소의 의존성을 함께 써요(루트의 `.env`도 함께 써요. 거기에 `NOMBRE_MAX_JOUEURS`를 추가하세요). `npm run start:nba`로 실행하고, `npm run test:partie-4`로 테스트해요.

Joi와 Zod 보너스는 라이브러리가 아니라 동작을 확인해요. 4.14는 4.13에서 만든 검증으로도 통과해요. 4.16은 `ZodValidationPipe`만 따로 테스트해요. 이 파이프를 `POST /api/produits`에 연결하면 4.5\~4.7의 규칙(변형 상품, 불필요한 필드)을 대신하게 되는데, 강좌의 나머지 부분은 그 규칙을 계속 써요.

파트 5에서 쓰는 `@nestjs/typeorm`, `typeorm`, `pg`는 이미 `package.json`에 있어요. GraphQL 보너스용 패키지(`@nestjs/graphql`, `@nestjs/apollo`, `@apollo/server`, `graphql`, `@as-integrations/express5`)도 있어요. `npm install`이면 충분해요. 마이그레이션은 `src/migrations/`에 작성하세요(강좌가 알려 주는 경로예요). 테스트가 거기서 마이그레이션을 실행해요. `src/seed.ts` 스크립트는 테스트가 테스트용 데이터베이스에서 실행해요(`marketplace`에서는 절대 실행하지 않아요).

**GraphQL 보너스**(5.22~5.24)는 마켓플레이스 안에서, REST API 옆에 만들어요. 이 보너스의 테스트(`bonus-graphql.spec.ts`)는 `src/`의 어떤 파일도 `GraphQLModule.forRoot(...)`를 호출하지 않는 동안 **건너뛰어요**(*skipped*). 그래서 보너스를 하지 않아도 `npm run test:partie-5`는 초록색이에요. **Prisma 보너스**(5.19\~5.21)는 테스트하지 않아요. 강좌는 이 보너스를 별도의 NestJS 프로젝트에서 해요. 자체 데이터베이스, 생성된 클라이언트(`prisma generate`), `prisma migrate dev` CLI를 쓰는데, 이 저장소에는 어느 것도 들어갈 자리가 없어요.

## 파트 6: 직접 작성한 테스트를 테스트가 평가해요

파트 6에서는 **여러분이** 테스트를 작성해요. 그래서 저장소의 테스트는 여러분의 테스트를 확인해요. 테스트의 모양이나 이름은 보지 않아요. 실제로 실행해 봐요.

**강좌의 명령어.** 여기서 `npm test`는 저장소의 테스트(모든 파트)를 실행해요. 여러분이 작성한 테스트는 이렇게 실행하세요.

| 강좌에서는 | 여기서는 | 실행하는 것 |
|---|---|---|
| `npm test` | `npm run test:unit` | 직접 작성한 단위 테스트, `src/**/*.spec.ts` (설정: `vitest.config.unit.ts`) |
| `npm run test:watch` | `npm run test:unit:watch` | 같은 테스트를 저장할 때마다 다시 실행 |
| `npm run test:e2e` | `npm run test:e2e` | 직접 작성한 E2E 테스트, `test/**/*.e2e-spec.ts` (설정: `vitest.config.e2e.ts`) |
| `npm run test:cov` | `npm run test:cov` | 직접 작성한 단위 테스트를 커버리지와 함께 |

두 설정 파일은 `nest new`로 만든 프로젝트의 것과 같고, 딱 하나만 달라요. `include`가 `src/`와 `test/`로 한정돼요(강좌는 `**/*.spec.ts`라고 쓰는데, 여기서는 그러면 저장소의 테스트와 해답의 테스트까지 잡혀요). 강좌가 `vitest.config.ts`를 고치는 곳(6.15, 6.16)에서는 `vitest.config.unit.ts`를 고치세요.

**테스트를 평가하는 방법** (`npm run test:partie-6`):

1. 프로젝트를 **임시 폴더에 복사하고**(여러분의 저장소는 절대 바뀌지 않아요), 거기서 Vitest로 여러분의 테스트를 실행해요. 모두 통과해야 해요. **단위** 테스트가 도는 동안에는 데이터베이스에 접속할 수 없어요. 단위 테스트에는 데이터베이스가 필요 없어야 해요(6.6: 테스트 더블). **E2E** 테스트는 저장소의 테스트용 데이터베이스를 써요(`DB_*` 변수는 강제로 정해져요). 나머지(`NOMBRE_MAX_PRODUITS`…)는 `.env.test`에서 가져와야 하니, 이 파일을 커밋하세요(비밀 값은 하나도 없어요).
2. 그다음 테스트를 여러 번 다시 실행하는데, 매번 코드에 **일부러 버그를 하나 넣어요**. 가격 구간이 하나씩 밀리거나, 합계가 반올림되지 않거나, 수량 0을 받아들이거나, `livree → annulee` 전환을 허용하거나, 한도를 넘었는데도 `save`를 호출하거나, 아무것도 지우지 않고 `204`로 응답하는 라우트, 숨겨진 `409`… 이것을 **뮤테이션**이라고 해요. 쓸모 있는 테스트라면 **실패해야** 해요. 버그가 있는데도 테스트가 모두 초록색이면 연습 문제는 통과하지 못하고, 메시지가 어떤 버그를 놓쳤는지 알려 줘요. `expect(true).toBe(true)`나, 코드를 호출만 하고 아무것도 확인하지 않는 테스트는 어떤 뮤테이션도 잡지 못해요.
3. 뮤테이션은 **여러분의 코드를 고쳐 쓰지 않아요**. 코드를 감싸서, 노리는 경우에만 동작을 바꿔요(예: "10개면 정가"). 오류 메시지, 반올림 방식, 메서드 이름, 파일 위치는 여러분이 정한 그대로예요. 강좌는 `PrixService`나 `transitionner`를 어디에 작성할지 정하지 않아요. 테스트는 `src/` 전체에서 찾아요(`transitionner`는 export한 함수여도, 클래스의 메서드여도 돼요).
4. 6.12~6.16에서는 애플리케이션과 설정을 직접 확인해요. 테스트할 때 `.env`가 아닌 `.env.test`를 읽는지, 테스트할 때 `dropSchema`와 `synchronize`, `_test` 안전장치, 각 테스트 전의 `TRUNCATE … RESTART IDENTITY`, `fileParallelism: false`, `coverage.include`/`exclude`, 그리고 `lines: 80` 기준값이에요(기준값을 달성할 필요는 없어요. 강좌는 이 값을 설정하게 할 뿐, 넘기라고 하지 않아요).

오류를 읽으려고 일부러 무언가를 망가뜨리는 연습 문제(6.7, 6.8, 6.10…)는 직접 체크하세요. 6.11의 `v1` 접두사를 그대로 두면 파트 6의 테스트는 그것을 따라가요. 파트 3\~5의 테스트는 따라가지 않아요.

## 파트 7: 인증

파트 7의 패키지는 이미 `package.json`에 있어요. `argon2`, `@nestjs/jwt`, `@nestjs/throttler`, `helmet`, 그리고 보너스용 패키지(`@nestjs/passport`, `passport`, `passport-jwt`, `@types/passport-jwt`, `@clerk/backend`)예요. `npm install`이면 충분해요(npm이 `argon2`에 대해 `allow-scripts` 경고를 보여 줄 수 있지만, 패키지는 그래도 잘 동작해요).

**테스트가 준비해 주는 것.** 테스트는 자기만의 `JWT_SECRET`과 `JWT_REFRESH_SECRET`(32자보다 길어요), 그리고 `THROTTLE_ACTIF=false`로 애플리케이션을 시작해요. 이 비밀 값을 알기 때문에 여러분의 토큰 서명을 확인할 수 있고, 기다리지 않고 토큰을 만들 수도 있어요(만료된 토큰, 위조된 토큰, 다른 비밀 값으로 서명한 토큰). 토큰을 얻으려고 **여러분의 라우트로** 회원 가입하고 로그인해요(`POST /api/auth/inscription`, `POST /api/auth/connexion`). 그리고 강좌처럼 SQL `UPDATE`로 계정을 `vendeur`나 `admin`으로 바꿔요. 데이터베이스에 비밀번호도 refresh token도 평문으로 저장되지 않았는지 확인해요(argon2 해시).

**요청 횟수 제한**은 꺼져 있어요(`THROTTLE_ACTIF=false`). 그것을 확인하는 테스트만 예외예요. 이 테스트들은 각자 자기 애플리케이션을 시작하니 카운터가 새것이고, 1분이 지나길 기다리지 않고 6번째 시도(또는 101번째 요청)를 확인해요. `skipIf`가 `process.env.THROTTLE_ACTIF`를 읽기 전까지는(7.19) 다른 테스트에서 인증 라우트가 `429`로 응답해요. 메시지가 그렇다고 알려 줘요.

**여러분이 작성한 테스트에서는**(`npm run test:e2e`) `.env.test`에 테스트용 `JWT_SECRET`과 `JWT_REFRESH_SECRET`(절대 `.env`의 값을 쓰지 마세요), 그리고 `THROTTLE_ACTIF=false`를 추가하세요. 파트 7에서는 여러분의 테스트를 평가하지 않아요(그건 파트 6의 역할이었어요). 그래도 작성하세요. 강좌가 요구해요.

**더는 통과하지 않는 것.** 파트 7부터, 애플리케이션을 시작하는 파트 5와 6의 테스트는 여러분의 코드에서 더는 통과할 수 없어요. `JWT_SECRET` 없이 애플리케이션을 시작하고(이제 애플리케이션이 거부해요), 토큰 없이 라우트를 호출하거든요(전역 가드를 두면 `401`, 7.8). 정상이에요. `npm run test:partie-7`을 실행하세요. 단위 테스트를 평가하는 파트 6의 테스트(6.1~6.6, 6.15, 6.16)는 계속 초록색이에요. 파트 7의 해답도 파트 7의 테스트로만 확인해요. 마찬가지로 파트 5의 GraphQL 보너스는 그대로는 더 동작하지 않아요. 강좌의 가드는 `switchToHttp()`로 요청을 읽는데, GraphQL 요청에는 그게 없어요.

**보너스.** Passport 테스트(`bonus-passport.spec.ts`)는 `src/`의 어떤 파일도 `PassportStrategy(...)`를 호출하지 않는 동안 건너뛰어요. Clerk 테스트(`bonus-clerk.spec.ts`)는 어떤 파일도 `@clerk/backend`를 import하지 않는 동안 건너뛰어요. 강좌처럼, 테스트는 여러분의 전략(또는 `ClerkGuard`, `ProfilClerk` 엔티티, `ProfilsService`)을 따로 떨어진 작은 테스트 모듈에 올려요. Clerk에는 계정이 필요 없어요. 테스트가 RSA 키 쌍을 만들고, Clerk의 토큰을 흉내 낸 토큰에 서명하고, `CLERK_JWT_KEY`로 공개 키를 가드에 넘겨요. 진짜 계정(7.26)은 테스트하지 않아요. 비밀 키와 진짜 세션 토큰이 필요하거든요.

## 파트 8: 요청의 생명 주기

설치할 패키지는 없어요. 모두 NestJS(그리고 이미 있는 RxJS)에서 와요.

**테스트가 준비해 주는 것.** 파트 7과 같아요. 자기만의 비밀 값(`JWT_SECRET`, `JWT_REFRESH_SECRET`), `THROTTLE_ACTIF=false`, 여러분의 라우트로 가입하고 로그인한 다음 SQL `UPDATE`로 `vendeur`나 `admin`이 된 계정이에요. 상점, 상품, 변형 상품은 여러분의 엔티티로 바로 넣어요. 주문은 `POST /api/commandes`로 해요. 주문 상태(8.7)는 강좌처럼 SQL로 바꿔요. 8.11의 내부 필드는 이름을 마음대로 정해도 돼요. 파트 3\~7의 컬럼 말고 `Produit`에 더 있는 컬럼이 그 필드예요.

**`{ data }` (8.13).** 전역 인터셉터를 두고 나면 파트 8의 테스트는 `body.data`를 읽고, 그 전에는 `body`를 읽어요. 두 경우 모두 동작해요. 오류는 필터의 형식(8.14)을 그대로 유지해요.

**여러분의 테스트를 평가해요.** 파트 6처럼, 강좌가 무엇을 테스트할지 정확히 말할 때만이에요. 요청 식별자(8.4)와 오류 형식(8.14)의 테스트는 `X-Request-Id`를 다루는 `test/**/*.e2e-spec.ts` 파일에서, 상태 가드(8.10), 내부 필드 인터셉터(8.11), 필터(8.16)의 테스트는 `src/**/*.spec.ts`에서 찾아요. 테스트가 통과해야 하고, 그다음 클래스에 일부러 버그를 넣으면 실패해야 해요(의심스러운 식별자를 그대로 쓰기, 메시지에 상태 없이 거부하기, 데코레이터가 없는 라우트를 거부하기, 말이 안 되는 식별자를 데이터베이스로 보내기, 내부 필드가 모두에게 보이거나 원래 응답에서 지워지기, `500`에 비밀 값이 담기기, `4xx`를 로그에 남기기…). 가드와 인터셉터는 여러분의 라우트(`POST /api/commandes/:id/expedier`, `GET /api/produits`, `GET /api/produits/:id`)에서 찾아요. 이름과 파일은 자유예요. `.env.test`에 없는 변수(`JWT_SECRET`…)는 테스트가 넣어 줘요. 생명 주기의 순서(8.1~8.3)와 로그(8.5)의 테스트는 평가하지 않아요. 직접 실행해 보세요.

**더는 통과하지 않는 것.** 8.13 이후에는 파트 7의 테스트(그리고 애플리케이션을 시작하는 파트 5와 6의 테스트)가 거의 모두 실패해요. `body.id`나 `body.accessToken`을 읽는데, 이제는 `body.data` 안에 있거든요. 이것이 바로 이 연습 문제의 목적이에요. `npm run test:partie-8`을 실행하세요. 8.15 이후에는 `409`의 메시지가 더 이상 서비스의 메시지(`Cette ressource existe déjà`)가 아니에요. 단위 테스트를 평가하는 파트 6의 테스트(6.1~6.6, 6.15, 6.16)는 계속 초록색이에요. 파트 8의 해답은 파트 8의 테스트로만 확인해요. 해답 자체의 E2E 테스트(`solutions/partie-8/test/` 안)는 `{ data }`에 맞게 고쳤어요.

## 파트 9: 깔끔한 API 설계하기

`@nestjs/swagger`는 이미 `package.json`에 있어요. `npm install`이면 충분해요.

**테스트가 준비해 주는 것.** 파트 7, 8과 같아요. 자기만의 비밀 값, 여러분의 라우트로 로그인한 계정, 여러분의 엔티티로 넣은 상품, 판매자, 변형 상품, `POST /api/commandes`로 넣은 주문이에요. 파일마다 빈 데이터베이스에서 다시 시작해서 자기만의 데이터를 넣어요(페이지네이션용 상품 25개, 9.12용으로 손으로 만든 순위…). 처음부터 있는 데이터는 전혀 가정하지 않아요. 문서는 `configurerSwagger(app)`가 **돌려주는** 문서에서 읽어요(없으면 `/docs-json`에서). `main.ts`는 `/docs`를 공개하는지 확인하려고 한 번 실행해요. 버전 관리는 `configurerApp`에서 켜야 해요(테스트는 `main.ts`처럼 이 함수를 호출해요).

**`{ data }` (8.13)와 페이지.** 파트 9의 해답은 8.13의 전역 인터셉터를 그대로 둬요. 그래서 `GET /v2/api/produits`는 `{ "data": { "donnees": [...], "meta": {...} } }`로 응답하고, 커서는 `{ "data": { "donnees", "curseurSuivant" } }`로 응답해요. 테스트는 응답이 감싸져 있으면 `body.data`를, 아니면 `body`를 읽어요. 둘 다 동작해요. 강좌는 테스트를 감싸지 않은 형태(`r.body.donnees`)로 써요. 8.13이 없는 늑대인간 게임 애플리케이션이기 때문이에요. 해답은 이 감싸기도 문서에 적어요. `ApiPage`가 `{ data: { donnees, meta } }`를 설명해요(문제 9.7이 요구해요). 테스트는 `data`가 있든 없든 문서를 받아들여요. 오류는 감싸지 않아요(8.14의 형식에 9.13의 `champs`를 더한 것). 또 다른 부작용도 있어요. 내부 필드 인터셉터(8.11)가 이제 배열이 아니라 페이지를 받아요. 해답은 이 인터셉터가 `donnees` 안의 `prixAchat`를 숨기도록 고쳐요(강좌는 이 이야기를 하지 않고, 파트 9의 테스트도 확인하지 않아요).

**"센트 단위" 가격.** 문제 9.2와 9.10은 센트 단위 가격을 말하지만, 마켓플레이스는 파트 5부터 가격을 유로로 저장해요(`numeric` 컬럼, 텍스트로 반환: `"30.00"`). 해답은 데이터베이스에는 유로를 그대로 두고 `prixMin`/`prixMax`를 센트로 읽어요(`p.prix * 100 >= :prixMin`). 테스트는 유로로 읽는 범위도 받아들여요. `ProduitReponseDto`의 가격 타입은 확인하지 않아요.

**자유롭게 정할 수 있는 것.** 순위(9.12)의 필드 이름: `rang`만 정해져 있어요. 매출은 숫자여도 텍스트여도 되고, 판매자는 이름이나 식별자로 나타내도 돼요. 동점 처리 기준은 여러분이 정해요. 다만 항상 같은 순서가 나와야 해요. `@ApiErreurs`를 붙이는 세 라우트(9.14). v2의 기본 순서: 목록이 이미 최신순으로 정렬되어 있지 않으면, 중복 테스트(9.9)는 `?tri=id&ordre=desc`를 써요. 판매 중인 상품 필터는 `GET /v2/api/produits`에서만 확인해요.

**검색**(`?recherche=`, 강좌의 섹션 d)은 어떤 연습 문제도 요구하지 않아요. 검색 테스트(`%`와 `_` 이스케이프)는 `GET /v2/api/produits`가 이 매개변수를 거부하는 동안 건너뛰어요(*skipped*).

**계약 테스트(9.15)를 평가해요.** 파트 6, 8과 같아요. `toMatchFileSnapshot`을 호출하는 `test/**/*.e2e-spec.ts` 파일을 프로젝트 복사본에서 `CI=true`로 실행해요(기준 파일이 없으면 새로 만들지 않고 테스트가 실패해요). 여러분이 **커밋한** 파일로 통과해야 하고, 그다음 `ProduitReponseDto`의 첫 번째 필드 이름을 문서에서 바꾸면 실패해야 해요(뮤테이션은 불러온 클래스의 `@ApiProperty` 메타데이터를 바꿀 뿐, 여러분의 파일은 절대 바꾸지 않아요). 문서의 일부(`document.info`)만 고정하는 테스트는 버티지 못해요. 문서를 일부러 바꿨다면 E2E 테스트를 `-u`로 다시 실행하고 파일을 커밋하세요.

**더는 통과하지 않는 것.** 파트 8과 비교해 새로운 건 없어요. 8.13 이후 실패하던 파트 6과 7의 테스트는 계속 실패하고, 나머지는 계속 초록색이에요. 검증에 실패했을 때의 키를 비교하는 8.14의 테스트는 9.13의 `champs`를 받아들여요(`400`일 때만요). 그래서 파트 9의 해답에서도 `npm run test:partie-8`은 초록색이에요. 파트 9의 해답은 파트 9의 테스트로만 확인해요. 해답 자체의 테스트(`solutions/partie-9/test/`, `openapi.snapshot.json` 포함)도 통과해요.

## 파트 10: 프로덕션 배포

`@nestjs/terminus`, `ioredis`, `yaml`(테스트에서 YAML 파일을 읽으려고 써요)은 이미 `package.json`에 있어요. `npm install`이면 충분해요. **데이터베이스와 Redis**가 필요해요. `docker compose up -d`를 실행하세요(이제 저장소의 `compose.yaml`이 `db`와 `redis`를 시작해요). 10.7에서 `compose.yaml`을 완성하고 나면, Compose는 `${JWT_SECRET:?…}`와 다른 필수 변수를 위해 `.env`를 읽어요. `docker compose up -d db redis`를 실행할 때도요. 그러니 이 변수들은 `.env`에 그대로 두세요.

**연습 문제를 확인하는 세 가지 방법.**

1. **테스트가 시작하는 여러분의 애플리케이션**: 파트 7\~9처럼 시작해요(테스트의 비밀 값, 테스트용 데이터베이스, 테스트용 Redis). 환경 변수 검증(직접 호출), `.env` 없이 불러온 `data-source.ts`, 진짜 Redis 위의 `RedisThrottlerStorage`, 재시작 후에도 남는 카운터, 데이터베이스를 닫았을 때(`destroy()`, 강좌처럼), 그다음 Redis 연결을 끊었을 때의 `/sante/pret`, `trust proxy`(`X-Forwarded-For`), `creerLogger`와 로그의 매개변수를 확인해요.
2. **컴파일한 여러분의 애플리케이션**: 프로덕션처럼 실행해요. 프로젝트 복사본에서 `nest build`를 하고(여러분의 `dist/`는 건드리지 않아요), 별도 프로세스에서 `NODE_ENV=production`으로, **`.env` 파일 없이** `node dist/main.js`를 실행해요. 테스트는 시작 거부(종료 코드 `1`, 변수 이름을 알려 주는 메시지, `NODE_ENV=prod` 거부), `404`가 되는 `/docs`, JSON 로그(`params.requeteId`…), `.env` 없이 실행한 `npx typeorm migration:show -d dist/data-source.js`, 그리고 정상 종료를 확인해요. `GET /api/demo/longue` 도중에 `SIGTERM`을 보내도 요청이 `200`으로 끝나야 해요. 컨테이너 밖에서는 요청이 끝난 뒤 NestJS가 신호를 자기에게 다시 보내요. 그래서 프로세스가 이 `SIGTERM`으로(또는 코드 `0`으로) 끝나요. 정상이에요. 프로젝트가 컴파일되지 않으면 이 테스트들이 먼저 그것을 알려 줘요.
3. **여러분의 배포 파일**: 아무것도 실행하지 않고 읽기만 해요. `Dockerfile`, `.dockerignore`, `compose.yaml`, `compose.prod.yaml`, `.github/workflows/*.yml`이에요. 서비스 이름은 자유예요. 데이터베이스는 이미지가 PostgreSQL인 서비스, Redis는 이미지가 Redis인 서비스, 마이그레이션은 명령에 `migration:run`이 들어 있는 서비스, API는 남은 서비스예요. 워크플로에서 "테스트 작업"은 `npm test`(또는 `npm run test:partie-…`)를 실행하는 작업이에요.

**진짜 Docker로(선택 사항).** `docker.spec.ts`는 이미지를 빌드하고(`docker build`, 1~3분), `id`(root가 아님), `ls -a`(`dist`, `node_modules`, `package.json`만), 변수 없이 종료 코드 `1`, `docker image inspect`(`NODE_ENV=production`만), TypeORM CLI가 있고 NestJS CLI는 없는지 확인해요. 그다음 `docker compose config`로 파일을 검증해요(아무것도 실행하지 않아요). 테스트 이미지는 마지막에 지우고, 아무것도 push하지 않아요. 이 테스트들은 `docker info`가 응답하지 않을 때, CI 안에서(`CI`나 `GITHUB_ACTIONS` 변수: GitHub에서는 절대 실행되지 않아요), 또는 `TESTS_DOCKER=0`일 때 **건너뛰어요**(*skipped*). `TESTS_DOCKER=1`이면 강제로 실행해요.

**여러분의 테스트를 평가해요.** 파트 6, 8, 9와 같아요. `validerEnvironnement` 테스트(10.1: `NOMBRE_MAX_PRODUITS` 변환, 필수인 `DB_HOST`, `NODE_ENV (isIn)`), `src/journal.spec.ts`(10.11: 프로덕션에서 텍스트 로그, 사라진 매개변수나 컨텍스트, 프로덕션에서 기록되는 `debug`, 개발 환경에서 JSON), `/sante/pret`을 다루는 E2E 파일(10.10: 항상 `200`인 준비 상태, 보고서 없는 `503`, 데이터베이스를 확인하는 생존 상태, `/sante/pret`의 `X-Request-Id`), `X-Forwarded-For`를 다루는 E2E 파일(10.15: 꺼진 `trust proxy`)이에요. 남용 테스트 파일(`THROTTLE_ACTIF = 'true'`를 쓰는 모든 E2E 파일)은 **두 번 연속** 실행해요. 각 테스트 전에 `flushdb()`를 하지 않으면 두 번째에 실패해요(10.8). `REDIS_HOST`와 `REDIS_PORT`는 강제로 정해져요(`DB_*`처럼). 나머지는 `.env.test`에서 가져오고, 없으면 테스트가 넣어 줘요.

**Redis를 비워요.** 강좌의 `beforeEach`처럼, 요청 횟수 제한을 다시 켜는 테스트는 테스트용 Redis를 비워요(`FLUSHDB`). 거기에 중요한 것은 두지 마세요. 파트 7의 남용 테스트도 Redis가 응답하면 비워요(응답하지 않으면 카운터가 아직 메모리에 있었던 거예요).

**직접 해야 하는 것.** `reflect-metadata`를 빼고 오류 적기(10.1). `@IsIn` 없는 버전과 `curl -i` (10.2). 고치기 전의 `ENOENT` 오류(10.3). `docker build`, `docker images`의 크기, 단순한 버전(10.4). `CACHED`, 시간, 컨텍스트 크기(10.5). `Dockerfile.fuite`, `docker history`, `docker rmi`, 이미지 안에서 `npm run migration:run` (10.6). `docker compose`로 실행하는 모든 것: `ps`, `\dt`, `No migrations are pending` (10.7), `docker compose restart api` 뒤의 `429` (10.8), 세 가지 장애와 시간 차이(10.9), `healthy`/`unhealthy` 상태(10.10), `docker compose logs api | grep` (10.11), `docker compose stop`, `-t 2`, 종료 코드(10.12). 8.5 테스트 고치기(10.11, 평가하지 않음). push, Actions 탭, actionlint, 잘못된 마이그레이션(10.13). Packages 탭, `docker pull`, `id`, pull request (10.14). `compose.prod.yaml`의 `pull`/`up -d`와 `curl http://127.0.0.1:3000/sante/pret` (10.15).

**fork의 CI.** 이제 저장소의 워크플로는 두 작업 모두에서 Redis를 시작해요(`REDIS_HOST: localhost`). 10.13에서는 테스트 전에 `npm run build`와 마이그레이션을 추가해요. 10.14에서는 `image` 작업이 테스트 작업에 의존해요(`needs`). 그런데 `npm test`는 **모든** 파트를 실행하고, 그중에는 여러분의 최종 코드에서 더는 통과할 수 없는 파트도 있어요. 그리고 `exercices` 작업에는 `continue-on-error: true`가 붙어 있어요. 그래서 파트 10의 해답은 이 작업에서 `continue-on-error` 없이 `npm run test:partie-10`을 실행해요. 그래야 `needs`가 의미가 있어요. 해답은 `migration:generate --check`가 요구하는 `ProfilClerk`(보너스 7.25)의 마이그레이션도 추가해요. E2E 테스트는 `synchronize`로 테이블을 만들었고, 어떤 마이그레이션도 그 테이블을 만든 적이 없었거든요.

**더는 통과하지 않는 것.** 파트 8과 9에는 새로운 게 없어요. 두 파트의 테스트는 파트 10의 해답에서 통과해요. 파트 9의 해답에서 이미 실패하던 파트 3\~7의 테스트는 계속 실패하고, 그 테스트들만 실패해요. 파트 10의 해답은 파트 10의 테스트로만 확인해요. 해답 자체의 테스트(`solutions/partie-10/test/`, `/sante/pret`과 `/api/demo/longue`를 반영해 갱신한 계약 기준 파일 포함)도 통과해요.

## 파트 11: 더 알아보기

파트 11의 패키지는 이미 `package.json`에 있어요. `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io-client`(테스트용), `@nestjs/bullmq`, `bullmq`, `@socket.io/redis-adapter`, 그리고 보너스 e를 위한 `stripe`예요. `npm install`이면 충분해요(npm이 `msgpackr-extract`에 대해 `allow-scripts` 경고를 보여 줄 수 있어요. BullMQ를 빠르게 해 주는 선택 사항이라, 없어도 BullMQ는 잘 동작해요). 파트 10처럼 **데이터베이스와 Redis**가 필요해요(`docker compose up -d`).

**테스트가 준비해 주는 것.** 파트 7부터와 같아요. 자기만의 비밀 값, 여러분의 라우트로 가입하고 로그인한 다음 SQL로 `vendeur`나 `admin`이 된 계정, 여러분의 엔티티로 넣은 상점, 상품, 변형 상품, `POST /api/commandes`로 넣은 주문(구매자의 토큰 사용)이에요. 여기에 더해 `DELAI_PAIEMENT_MS=3600000`(테스트 도중에는 어떤 주문도 만료되지 않아요. 200 ms, 5 s, 0으로 정하는 테스트만 예외예요)과, 테스트가 전달하는 웹훅에 서명할 때 쓰는 비밀 값 `WEBHOOK_SECRET`이 있어요. 애플리케이션은 강좌가 테스트에서 되풀이하게 하는 것처럼 `rawBody: true`로 만들고(11.13), **빈 포트**에서 요청을 기다려요. 진짜 `socket.io-client` 클라이언트가 WebSocket으로 `io(url, { auth: { jeton } })`를 써서 접속해요(토큰은 `auth.token`과 `Authorization` 헤더에도 있어요. 거기서 읽는다면요). 그래서 게이트웨이는 API 서버 위에 올라가야 하고(포트 번호 없는 `@WebSocketGateway()`, `namespace`는 써도 돼요), `RedisIoAdapter`는 `configurerApp`에서 연결해야 해요(11.9). 테스트가 거기서 찾아요.

**정해진 기다림, 아무렇게나 정한 지연은 없어요.** 기다리는 이벤트는 3~5초 안에 도착해야 해요. 그보다 늦으면 메시지가 어떤 이벤트가 빠졌고 왜 빠졌는지 알려 줘요. 클라이언트가 **아무것도** 받지 않는지 확인할 때는, 테스트가 서버를 통해 그 클라이언트에게 마지막 메시지를 하나 보내고 그것이 도착하길 기다려요. socket.io는 순서대로 전달하니, 코드가 그 전에 보낸 것은 모두 이미 도착해 있어요(강좌의 왕복 확인을 서버 쪽에서 하는 거예요). 작업은 Redis(`QueueEvents`)에서 기다려요. 어느 worker나 인스턴스가 처리하든 상관없어요. 큐는 **이름이 무엇이든** 애플리케이션 안에서 찾아내고, 각 테스트 전에 비워요(`obliterate`). 거기에 아무것도 두지 마세요. 한 시간을 기다리지 않고 만료를 실행하려고, 테스트는 작업을 앞당겨요(`job.promote()`).

**재시작 (11.9).** 테스트할 때 애플리케이션은 시작할 때마다 데이터베이스를 비워요(`dropSchema`, 6.12). 그러면 만료할 주문도 함께 사라지고, 작업은 `'ignoré'`를 돌려줄 거예요. 그래서 테스트는 새 애플리케이션이 시작된 뒤, 작업 시간이 되기 전에 주문과 그 구매자를 원래 모습 그대로 데이터베이스에 다시 넣어요. 그 전에, 애플리케이션이 멈춘 상태에서 작업이 아직 Redis에서 기다리고 있는지 먼저 확인해요. 두 인스턴스 테스트에서는 두 애플리케이션이 같은 프로세스에서 돌고, 첫 번째 애플리케이션의 worker는 일시 정지해요(`worker.pause()`).

**자유롭게 정할 수 있는 것.** `commande:creee` 안 `produit`의 형태(이름, 식별자, 또는 둘 중 하나를 담은 객체). 11.6 확인 응답의 요소(`commandeId`나 `id`, 그리고 그 `lignes`). 큐와 파일의 이름. `Commande` → `Compte` 관계의 이름(11.5). 실패한 가져오기의 이유를 담는 필드(11.11: 테스트는 응답에서 `job.failedReason`을 찾아요). 알 수 없는 주문에 대한 응답(11.15: `200`이나 `4xx`, `500`은 절대 안 돼요). HTTP 응답은 감싸도(`{ data }`, 8.13) 되고 감싸지 않아도 돼요.

**보너스.** 작업 큐 테스트(`bonus-imports.spec.ts`)는 `src/`의 어떤 라우트에도 `imports`가 없는 동안 건너뛰어요(*skipped*). 웹훅 테스트(`bonus-webhooks.spec.ts`)는 어떤 파일도 `stripe`를 import하지 않는 동안 건너뛰어요. 쓰기 **하나**를 실패시키려고(11.11의 세 번째 상품, 11.15의 결제), 테스트는 PostgreSQL 안에 장애를 심어요(트리거를 넣었다가 나중에 지워요). 코드가 어떤 방식으로 쓰든(리포지토리, 트랜잭션, 강좌의 `vi.spyOn`) 여러분의 코드는 건드리지 않아요. Stripe 계정은 필요 없어요. 전달하는 웹훅은 테스트가 `generateTestHeaderString`으로 서명해요. 그중 하나는 공백을 넣어 작성해요(**원본** 본문만 올바른 서명을 가져요). `main.ts`는 `rawBody: true`를 확인하려고 한 번 실행해요.

**직접 해야 하는 것.** 타입을 지정한 인터페이스(11.1: 실행할 때는 아무것도 확인되지 않아요). 필터 없이 해 보기, 테스트의 오류, `exception` 이벤트의 내용(11.2). `getType() !== 'http'` 줄을 빼고, 그다음 `cors` 옵션을 빼고, 무슨 일이 일어나는지 적기(11.3). 줄 필터링을 빼고 **여러분의** 테스트가 실패하는 걸 보기(11.5). `expiration:12` 식별자와 그 오류(11.7). 알 수 없는 식별자에 `file.remove(…)`가 무엇을 응답하는지, 그리고 왜 `getJob`을 쓰는지(11.8). 어댑터 없이 실행한 테스트의 오류(11.9). `removeOnComplete`에 대한 문장(11.12). `rawBody` 없을 때의 메시지, 중복 제거 없이 보낸 두 번째 전달의 상태(11.13, 11.14). 알 수 없는 주문에 대한 문장(11.15). **직접 작성한 테스트**(강좌는 연습 문제마다 테스트를 요구해요)는 이 파트에서 평가하지 않아요. 그래도 작성하세요. 해답의 테스트(`solutions/partie-11/test/`)를 참고해도 좋아요.

**전역 가드.** 섹션 a의 수정(`AuthGuard` 맨 앞의 `if (contexte.getType() !== 'http') return true;`)은 꼭 필요해요. 이게 없으면 게이트웨이의 이벤트마다 가드에서 오류가 나요. 알아 둘 부작용이 하나 있어요. GraphQL 요청(파트 5의 보너스)도 `http`가 아니에요(`getType()`이 `'graphql'`이에요). 그래서 이제 **토큰 없이** 가드를 통과해요. 해답은 강좌의 이 동작을 그대로 둬요. GraphQL 보너스를 유지한다면 이 컨텍스트를 따로 처리하세요.

**더는 통과하지 않는 것.** 새로운 건 없어요. 파트 11의 해답에서 파트 8, 9, 10의 테스트는 모두 통과하고, 파트 10의 해답에서 이미 실패하던 파트 3~7의 테스트는 계속 실패하고, 그 테스트들만 실패해요. 여러분의 코드에서 조심할 함정이 세 가지 있어요.

- 환경 변수 검증이 `DELAI_PAIEMENT_MS`나 `WEBHOOK_SECRET`을 **필수로 요구하면**, 10.1의 테스트가 실패해요. 이 테스트는 완전한 환경을 넣어 검증을 호출하는데, 그건… 파트 10의 완전한 환경이거든요. 지연 시간에는 기본값을 주고, 비밀 값은 강좌처럼 쓸 때 `getOrThrow`로 읽으세요(다른 테스트는 두 변수를 모두 넣어 줘요).
- 이제 `configurerApp`이 설정(`RedisIoAdapter`가 쓰는 Redis 주소)을 읽어요. 그래서 `ConfigModule` 없이 작은 모듈을 올리는 E2E 테스트(파트 6의 `test/prix.e2e-spec.ts`)는 더는 이 함수를 호출할 수 없어요. 해답처럼 이 모듈에 `ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })`를 추가하세요.
- 강좌의 어댑터는 Redis 연결을 `quit()`으로 닫아요. 연결이 아직 열리는 중일 때도요(시작하자마자 멈추는 애플리케이션. 많은 테스트가 이렇게 해요). 그러면 대기 중인 구독이 거부되고(`Unhandled Rejection: Connection is closed.`), Vitest는 이 오류를 여러분의 테스트 탓으로 셈해요. 파트 9와 10이 평가하는 테스트도 포함해서요. 해답은 각 연결이 다 열릴 때까지 기다린 다음 닫아요(`redis-io.adapter.ts`). 파트 11의 테스트는 어댑터가 준비될 때까지 기다린 다음 진행해요.

파트 11의 해답은 파트 11의 테스트로만 확인하고, 해답의 워크플로는 `npm run test:partie-11`을 실행해요. 해답 자체의 테스트(`solutions/partie-11/test/`)도 통과해요. 계약 기준 파일은 가져오기 라우트를 반영해 갱신했어요(결제 대행사가 호출하는 웹훅은 `@ApiExcludeController()`로 문서에서 뺐어요). 강좌의 코드와 다른 점이 두 가지 있고, 주석으로 표시해 두었어요. `marquerPayee(id, base?)`는 웹훅 트랜잭션의 매니저를 받아요(11.14). 결제와 이벤트 기록이 함께 취소되게 하려는 거예요. 그리고 위에서 말한 어댑터 닫기예요. 해답의 테스트에서는 `DELAI_PAIEMENT_MS`를 `AppModule`을 불러올 때 한 번만 읽어요. 그래서 타이머 테스트는 지연 시간을 바꾸지 않고 `job.promote()`로 작업을 앞당겨요.

나머지 파트는 강좌를 쓰는 대로 추가될 거예요.
