# NestJS Open · 练习

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [한국어](README.ko.md) · **简体中文**

这是 [NestJS Open](https://github.com/bu7ch/nestjs-open) 课程的练习仓库。你在这里写练习：从第 1 和第 2 部分的小文件，到第 3 部分开始的你的 **交易平台** 。测试会告诉你每个练习是否完成。

## 开始

1. **Fork** 这个仓库（GitHub 上的 *Fork* 按钮），然后克隆你的 fork。
2. 安装并启动：

   ```bash
   npm install
   npm run start:dev
   ```

3. 做课程某一部分的练习：前两部分写在 `partie-1/` 和 `partie-2/` 里，之后写在 `src/` 里。
4. 检查它们：

   ```bash
   npm run test:partie-1   # 第 1 部分的练习（在 partie-1/ 中）
   npm run test:partie-2   # 第 2 部分的练习（在 partie-2/ 中；3000 端口必须空闲）
   npm run test:partie-3   # 第 3 部分的练习
   npm run test:partie-4   # 第 4 部分的练习
   npm run test:partie-5   # 第 5 部分的练习（数据库已启动）
   npm run test:partie-6   # 第 6 部分的练习（你自己的测试，数据库已启动）
   npm run test:partie-7   # 第 7 部分的练习（身份验证，数据库已启动）
   npm run test:partie-8   # 第 8 部分的练习（请求的生命周期，数据库已启动）
   npm run test:partie-9   # 第 9 部分的练习（设计一个整洁的 API，数据库已启动）
   npm run test:partie-10  # 第 10 部分的练习（上线部署，数据库和 Redis 都已启动）
   npm run test:partie-11  # 第 11 部分的练习（实时、任务队列、webhook；数据库和 Redis）
   npm test                # 所有部分
   ```

   也可以按编号一次只检查一个练习：

   ```bash
   npm run exo 5.7
   ```

   如果这个练习没有任何测试检查，命令会告诉你，并列出有测试的练习。

失败的测试会告诉你它检查的是 **哪个练习** （`3.6 · …`），通常还会说缺了什么。一开始全是红的：这很正常。

每次 `push`，GitHub Actions 都会在你的 fork 上运行同样的测试（*Actions* 标签页）。`exercices` 这个 job 是可选的：在你完成之前，它可以是红的。

## 从其他部分开始

每一部分都建立在前一部分之上。如果你卡住了，或者你已经掌握了前面几部分，可以从上一部分的参考答案开始：

```bash
npm run reprendre 6    # 开始第 6 部分，使用第 5 部分的参考答案
```

- `src/` 和 `test/` 会被 **整个替换** 。参考答案的其他文件（`Dockerfile`、`compose.yaml`…）会复制并覆盖你的文件。
- 如果你在 Git 中还有未保存的工作（`git commit`），命令会拒绝开始：这样你的旧代码始终可以找回。
- 它会下载参考答案：你需要联网。它不会动你的 `.env`、你的数据库和 `bonus-nba/`。它会显示你的 `.env` 中缺少的变量，以及创建数据表的命令。
- 如果你的数据库里已经有之前尝试留下的表，迁移会失败。`docker compose down -v` 会删除数据库 **和它的所有数据** ，然后 `docker compose up -d` 会创建一个空的数据库。

## 测试检查什么（以及不检查什么）

- 它们检查 **行为** （URL、状态码、返回的数据、验证消息），以及课程要求的一些结构选择（`ProduitsModule`、`ProduitsService`…，放在 `npx nest g` 生成的位置）。
- 从第 4 部分开始，它们会 **像真实环境一样** 启动你的应用：执行你的 `main.ts`（带上它的 `ValidationPipe` 和 `ConfigService`），或者在第 6 部分写好之后执行你的 `configurerApp`。
- 它们 **从不读取你的 `.env`** ：每个测试自己提供变量（`PORT`、`NOMBRE_MAX_PRODUITS`、`DB_*`、`JWT_SECRET`、`REDIS_*`…）。把你的 `.env` 留给 `npm run start:dev`。
- 在第 9 部分，如果存在你的 `src/configurer-swagger.ts`，它会在 `configurerApp` 之后、在 `app.init()` **之前** 被调用（和课程中一样）。
- 它们不检查“手动”练习：安装、更换端口、故意破坏一个注入来阅读错误。这些练习要你自己在网站上勾选。
- 它们不评价你的代码风格。

## 数据库（从第 5 部分开始）

仓库提供了一个 `compose.yaml`：一个 PostgreSQL 16，带有用户、密码和 `marketplace` 数据库（也就是你的 `.env` 中的那个，用于 `npm run start:dev`、迁移和 `npm run seed`），另外还有第二个数据库 **`marketplace_test`** ，专供测试使用，在第一次启动时由 `docker/initdb/` 创建。

```bash
docker compose up -d      # 或者：podman compose up -d
```

这就是课程在 5.1 让你写的文件（名字是 `docker-compose.yml`）：读一读，但不要再创建第二个，Docker 会优先使用 `compose.yaml`。如果你的卷在加入 `docker/initdb/` 之前就已存在（这时测试数据库不会被创建），请手动创建它：

```bash
docker compose exec db psql -U marketplace -d marketplace -c 'CREATE DATABASE marketplace_test;'
```

从第 10 部分开始，同一个 `compose.yaml` 还会启动 **Redis** （`redis:7-alpine`，端口 6379）：第 10 部分的测试用 `REDIS_HOST=localhost` 和 `REDIS_PORT=6379` 连接它（在 `vitest.config.ts` 中设定，可以覆盖：`REDIS_PORT=56379 npm test`）。如果你的数据库容器已经在运行，`docker compose up -d redis` 就够了。

测试用 `DB_HOST=localhost`、`DB_PORT=5432`、`DB_USER=marketplace`、`DB_PASSWORD=marketplace` 和 `DB_NAME=marketplace_test` 连接（在 `vitest.config.ts` 中设定，可以覆盖：`DB_PORT=55432 npm test`）。它们 **拒绝任何名字不以 `_test` 结尾的数据库** ：因为它们会删除其中的表。每个测试文件都从全新的空表开始，这些表根据你的实体重新创建；迁移（练习 5.14 至 5.16）单独测试，在清空的数据库上执行。如果 PostgreSQL 没有响应，消息会提示你运行 `docker compose up -d`。

一旦你的应用接上了数据库（第 5 部分），第 3 和第 4 部分的测试就无法在你的代码上通过了：它们期望启动时内存中就有商品，并期望 `categories()` 是同步方法。这很正常：运行 `npm run test:partie-5`，而不是 `npm test`。参考答案也是一样：每个参考答案只由它所在部分的测试检查。

同样，在第 6 部分（d 节）之后，第 5 部分有四个测试在你的代码上不再通过，这是有意为之：在测试中，你的应用每次启动都会清空数据库（`dropSchema`），并用 `synchronize` 创建它（5.14 期望 `synchronize: false`，另外三个测试会重启应用，并期望找回它们的数据）。

## 参考答案

参考答案不在这个分支里，这样你不会偶然看到：它们在课程仓库的 `solutions` 分支里。想看某一部分的参考答案，请在自己 **尝试之后** ：

```bash
npm run solution 5     # 复制到 solutions/partie-5/，不会动你的代码
```

`solutions/` 文件夹被 Git 忽略：你可以随时删除它。`solutions/partie-N/src` 包含第 N 部分的参考答案（前两部分是 `solutions/partie-1/partie-1` 和 `solutions/partie-2/partie-2`）。它有两个用途：证明练习是可以完成的（GitHub Actions 会检查每个参考答案都能通过它的测试），以及在你 **尝试之后** 帮你解围。每个参考答案都是 `src/` 的完整副本：第 4 部分的参考答案包含第 3 部分的内容。从第 6 部分开始，它还包含你在 `src/` 之外写的内容：`test/`、`.env.test`、`vitest.config.unit.ts` 和 `vitest.config.e2e.ts`；第 10 部分还有 `Dockerfile`、`.dockerignore`、`compose.yaml`、`compose.prod.yaml` 和 `.github/workflows/ci.yml`。从第 8 部分开始，参考答案的测试变量放在 `vitest.config.e2e.ts` 中（而不是 `.env.test`）。

```bash
npm run verifier:solutions      # 所有参考答案
npm run verifier:solutions 3    # 只检查第 3 部分
```

## 已覆盖的部分

| 部分 | 由测试检查的练习 | 已检查的附加练习 | 需要你自己检查 |
|---|---|---|---|
| 1 · JavaScript 和 TypeScript | 1.1 至 1.5（`decrire`、`ajouterJoueur` 和 `main.mjs`、`compterVotes`、`attendre`、`attendreEnParallele`），1.6 和 1.7（`chargerJoueur`、`chargerJoueurPromesse`、`chargerJoueurAvecRepli`），1.8 至 1.11（`types.ts` 能编译，`phaseSuivante('matin')` 被拒绝），1.12 至 1.14（`Joueur`、`@Journal()`、`@Horodate()`） | — | `main.mjs`（1.2）和 `.then()`（1.4）的输出 |
| 2 · Node.js 和第一个服务器 | 2.1 至 2.4（`partie-2/serveur.mjs`，原样启动），2.5 和 2.7（`package.json`：`type`、`start`、`dev`），2.8 至 2.14（`partie-2/projet/serveur.js`：Express 路由、过滤、日志、`x-pseudo`、404） | — | 2.6（问题），`npm run dev` 的重启（2.7） |
| 3 · 你的第一个 NestJS 服务器 | 3.4 至 3.11（商品、分类、模块、服务） | — | 3.1 至 3.3，3.12 |
| 4 · 验证数据 | 4.1、4.2、4.4 至 4.13（DTO、class-validator、管道、`.env` 和 `ConfigService`） | 4.14 至 4.16（Joi、Zod），4.17 至 4.22（NBA 项目） | 4.3；4.13 的确切消息；`z.infer`（4.15）以及把 Zod 管道接到路由上（4.16） |
| 5 · 数据库 | 5.1（TypeORM 连接），5.3 至 5.18（实体、Repository（仓库）、关系、级联、`409`、迁移、测试数据） | 5.22 至 5.24（GraphQL） | 5.1（Docker/Podman、`.env`），5.2；`\dt`/`\d`/`psql` 的观察；5.13 的 SQL 错误（`varianteId` 999）；`package.json` 中的 `migration:*` 和 `seed` 脚本，5.16 的 `migration:show` 和 `synchronize` 尝试；`@InputType` 的第二个字段（5.24）；5.19 至 5.21（Prisma） |
| 6 · 测试你的 API | 6.1 至 6.6、6.9、6.11 至 6.16（你的单元测试、测试替身、端到端测试、测试数据库、覆盖率：见下文） | — | 6.7、6.8、6.10（故意破坏并记下错误）；“看着它们失败”（6.1、6.3）；6.11 的 `curl` 和 `v1` 前缀；`\dt` 和 `DB_NAME=marketplace npm run test:e2e`（6.12）；“记下哪个测试失败”和五次运行（6.14）；百分比和 HTML 报告（6.15）；偷懒的测试和调到 100 的阈值（6.16） |
| 7 · 身份验证 | 7.2（`Compte` 实体、迁移），7.4 至 7.6（注册、argon2、`409`、登录、JWT、`Identifiants invalides`、假哈希），7.8 至 7.10（全局守卫、`@Public()`、被拒绝的令牌、`GET /api/auth/moi`），7.12 至 7.14（角色、守卫的顺序、商品的所有权），7.15 至 7.17（refresh token、轮换、重复使用、退出登录、`jwtid`），7.18 至 7.20（throttler、`THROTTLE_ACTIF`、helmet、CORS） | 7.21、7.22（Passport），7.25（Clerk，使用测试生成的密钥） | 7.1、7.3、7.7（应用之外的脚本）；`\d comptes`（7.2），手动解码（7.5），时间测量（7.6）； **你自己的测试** （7.4 的单元测试，7.10、7.12、7.16、7.18、7.20 的端到端测试）以及调整第 6 部分的测试（7.8）；故意破坏并记录：7.11、7.13、7.17，7.19 的计数；7.17 的两个会话；`curl -i`（7.20）；7.23、7.24、7.26 |
| 8 · 请求的生命周期 | 8.4（`RequeteIdMiddleware`、`X-Request-Id`），8.6（排除 `/sante`、`X-Serveur`），8.7（订单状态、迁移、`@StatutRequis`、`POST /api/commandes/:id/expedier`），8.8（`GET /api/vendeurs/:vendeurId/commandes` 仅限所有者和管理员），8.9（荒谬的 ID 返回 `400`），8.11（隐藏内部字段），8.12（`DelaiMaximalInterceptor`），8.13（`{ data }`），8.14 至 8.16（`ToutesExceptionsFilter`、SQL 错误码对应的 `409`、不透露信息的 `500`）； **你的测试** （8.4、8.10、8.11、8.14 和 8.16），通过变异来评判 | — | 8.1 至 8.3（你对生命周期顺序的测试）；8.5（日志，以及二十来次运行）；8.9 的“故意破坏”；8.12 的演示路由及其含义；8.13 中失败的测试；8.15 中改变的消息；8.16 中忘记 `vi.restoreAllMocks()`；8.6 的 *函数式* 中间件（只检查响应头） |
| 9 · 设计一个整洁的 API | 9.1（`configurerSwagger`：标题、描述、`addBearerAuth`、路由、无需令牌的 `/docs` 和 `/docs-json`、在 `main.ts` 中调用），9.2（有描述的 `ProduitReponseDto`、`@ApiOkResponse`、`@ApiTags`、除 `@Public()` 路由外的 `@ApiBearerAuth`），9.4 至 9.6（`VERSION_NEUTRAL`、`/v2`、`/v1` 返回 `404`、`Deprecation`/`Sunset`、`deprecated`、两边的详情），9.7 至 9.9（分页、边界、`meta`、`@Type`、`ApiExtraModels`、游标、新增后分页的重复项），9.10 和 9.11（过滤、过滤后的总数、`prixMin`/`prixMax`、上架商品、白名单排序、平局判定），9.12（按聚合对卖家排名），9.13（`champs`），9.14（`ErreurDto`、`ApiErreurs`、没有悬空引用）； **你对固定契约的测试** （9.15），通过变异来评判 | 对 `%` 和 `_` 转义的搜索（d 节，练习中没有要求） | `/docs` 中的 Authorize 和试用（9.1）；没有 `@ApiProperty` 时的空 schema（9.2）；9.3（你对文档的测试、在 `app.init()` 之后的调用、`NODE_ENV` 策略）； **你的测试** （9.4 至 9.14）；“记下消息”以及没有 `ApiExtraModels` 时的 `/docs-json`（9.8、9.14）；一次性分支 `id DESC, (SELECT 1/0)` 以及去掉平局判定 `if` 的测试（9.11）；`-u`、diff 以及你关于破坏性变更的那句话（9.15） |
| 10 · 上线部署 | 10.1（验证整个环境、一行消息），10.2（拒绝启动，退出码 1；生产环境中 `/docs` 返回 `404`），10.3（没有 `.env` 时的 `data-source.ts` 和 `migration:show`），10.4 至 10.6（多阶段 Dockerfile、非 root 的 `USER`、基于 `node` 的 `CMD`、`.dockerignore`、层的顺序、`ENV`/`ARG` 中没有任何密钥），10.7（`compose.yaml`：服务、healthcheck、`depends_on` 及条件、变量），10.8（Redis 验证、`RedisThrottlerStorage`、重启后仍保留的计数器），10.10（`/sante` 和 `/sante/pret`、数据库或 Redis 断开时返回 503、`@SkipThrottle`、排除 `sante{/*reste}`），10.11（`creerLogger`、中间件的参数、编译后应用的 JSON 日志），10.12（`GET /api/demo/longue`、让请求完成的 `SIGTERM`、`stop_grace_period`），10.13 和 10.14（workflow：服务、构建、迁移、`image` job、GHCR），10.15（`compose.prod.yaml`、`trust proxy`）； **你的测试** （10.1、10.10、10.11 和 10.15）通过变异来评判，你的滥用测试文件运行两次（10.8） | — | 见“第 10 部分”一节：测量（大小、时间、`CACHED`、上下文），`Dockerfile.fuite` 和 `docker history`，所有用 `docker compose` 启动的内容（10.7 至 10.12），10.9，push、Actions 标签页、actionlint 和有问题的迁移（10.13），GHCR（10.14），启动 `compose.prod.yaml`（10.15） |
| 11 · 进阶 | 11.1（`vendeur:suivre`、`vendeur:<id>` 房间、确认 `{ ok: true }`、`commande:creee` 只发给相关卖家），11.2（DTO、`ErreursWsFilter`：确认中的验证错误和未知卖家），11.3（全局守卫放行 gateway；gateway 的 `cors`，拒绝 `mechant.example`），11.4（`Jeton manquant`、`Jeton invalide ou expiré`、所有者或管理员，其他人什么也收不到），11.5（各自的订单行，`Commande` → 从令牌填入买家及其迁移，`compte:<id>` 房间，`commande:statut` 只发给买家），11.6（确认中的补发、`disconnect()`/`connect()` 和真正的断线），11.7（延迟任务 `expiration` / `expiration-<id>`，延迟为 `DELAI_PAIEMENT_MS`，`annulee` 和 `ignoré`，`commande:statut`，真实地以 200 ms 运行），11.8（`marquerPayee`：`payee`，任务从 Redis 中移除），11.9（任务在重启后仍然存在；两个实例和 `RedisIoAdapter`） | 11.10 至 11.12（CSV 导入：`202`、`GET /api/imports/:id`、不产生重复的重试、backoff、`UnrecoverableError`、按指纹生成的 `jobId`），11.13 至 11.15（签名的 webhook：原始请求体、`main.ts` 中的 `rawBody`、错误、缺失、过期或请求体被修改的签名返回 `400`、重复、同时投递、故障后重放、未知订单） | 见“第 11 部分”一节：类型化接口（11.1），“故意破坏”的尝试以及要记下的内容（11.2、11.3、11.7、11.8、11.9、11.13、11.14）， **你自己的测试** （不评判），要写的句子（11.12、11.15） |

对于第 1 和第 2 部分，把每个练习写在题目给出的文件里，放在 `partie-1/` 或 `partie-2/` 下，并 **导出** 题目要求的内容：测试会导入它们。第 2 部分的测试会像你一样用 `node` 在 3000 端口启动你的服务器：运行测试前请先停掉你自己的服务器。Express 已经安装在根目录；你在 `partie-2/projet/` 中执行的 `npm install express`（2.8）不会造成影响。

对于第 4 部分，`class-validator`、`class-transformer`、`@nestjs/config`、`joi` 和 `zod` 已经在 `package.json` 中：`npm install` 就够了。

**NBA 附加项目** （4.17 至 4.22）是一个独立的项目：把它写在 `bonus-nba/src/` 文件夹里（有它自己的 `main.ts` 和 `app.module.ts`、`equipes/`、`joueurs/`…），而不是 `src/` 里。它共享仓库的依赖（以及根目录的 `.env`：在里面加上 `NOMBRE_MAX_JOUEURS`）；用 `npm run start:nba` 启动它，用 `npm run test:partie-4` 测试它。

Joi 和 Zod 附加练习检查的是行为，而不是库：用你在 4.13 写的验证，4.14 也能通过。4.16 只单独测试你的 `ZodValidationPipe`：如果把它接到 `POST /api/produits` 上，它会替换掉 4.5 至 4.7 的规则（变体、多余字段），而课程后面一直保留这些规则。

对于第 5 部分，`@nestjs/typeorm`、`typeorm` 和 `pg` 已经在 `package.json` 中，GraphQL 附加练习的包（`@nestjs/graphql`、`@nestjs/apollo`、`@apollo/server`、`graphql`、`@as-integrations/express5`）也在：`npm install` 就够了。把你的迁移写在 `src/migrations/` 中（课程给出的路径）：测试从那里执行它们。`src/seed.ts` 脚本由测试在测试数据库上执行（从不在 `marketplace` 上执行）。

**GraphQL 附加练习** （5.22 至 5.24）在交易平台里完成，和 REST API 放在一起。只要 `src/` 中没有任何文件调用 `GraphQLModule.forRoot(...)`，它的测试（`bonus-graphql.spec.ts`）就会被 **跳过** （*skipped*）：不做附加练习，`npm run test:partie-5` 也保持绿色。 **Prisma 附加练习** （5.19 至 5.21）没有测试：课程在一个单独的 NestJS 项目中完成它，有自己的数据库、生成的客户端（`prisma generate`）和 `prisma migrate dev` 命令行工具，这些都不属于这个仓库。

## 第 6 部分：你的测试，由测试来评判

在第 6 部分，写测试的是 **你** 。所以仓库的测试检查的是你的测试。它们不看测试的形式和名字：它们会运行这些测试。

**课程中的命令。** 在这里，`npm test` 运行的是仓库的测试（所有部分）。运行你自己的测试，请用：

| 课程中写的是 | 在这里输入 | 它运行什么 |
|---|---|---|
| `npm test` | `npm run test:unit` | 你的单元测试，`src/**/*.spec.ts`（配置：`vitest.config.unit.ts`） |
| `npm run test:watch` | `npm run test:unit:watch` | 同样的测试，每次保存时重新运行 |
| `npm run test:e2e` | `npm run test:e2e` | 你的端到端测试，`test/**/*.e2e-spec.ts`（配置：`vitest.config.e2e.ts`） |
| `npm run test:cov` | `npm run test:cov` | 你的单元测试，带覆盖率 |

这两个配置文件就是 `nest new` 生成的项目中的那些，只有一个区别：`include` 只限于 `src/` 和 `test/`（课程写的是 `**/*.spec.ts`，在这里会把仓库的测试和参考答案的测试也收进来）。课程修改 `vitest.config.ts` 的地方（6.15、6.16），你改 `vitest.config.unit.ts`。

**你的测试如何被评判** （`npm run test:partie-6`）：

1. 你的项目会被 **复制到一个临时文件夹** （你的仓库永远不会被修改），然后在那里用 Vitest 运行你的测试。它们必须全部通过。在你的 **单元** 测试运行期间，数据库无法连接：它们不应该需要数据库（6.6：测试替身）。你的 **端到端** 测试连接仓库的测试数据库（`DB_*` 变量是强制指定的）；其余变量（`NOMBRE_MAX_PRODUITS`…）必须来自你的 `.env.test`，所以你必须提交它（它不包含任何密钥）。
2. 然后它们会被再运行几次，每次都在你的代码中 **故意引入一个 bug** ：价格档位差了一个单位，总价不再四舍五入，接受数量为 0，允许 `livree → annulee` 状态转换，超过上限仍调用 `save`，一个路由返回 `204` 却什么都没删除，一个 `409` 被掩盖…这叫做 **变异** 。有用的测试必须 **失败** ：如果有 bug 时你的所有测试仍然是绿的，练习就不算通过，消息会告诉你哪个 bug 没被发现。`expect(true).toBe(true)`，或者调用了代码却什么都不检查的测试，经不住任何变异。
3. 变异 **不会写入你的代码** ：它们包裹你的代码，只在目标情况下改变它的行为（例如：“10 件时按全价”）。你的错误消息、你的四舍五入、你的方法名、你的文件位置都保持原样。课程没有说 `PrixService` 和 `transitionner` 写在哪里：测试会在整个 `src/` 中查找它们（`transitionner` 可以是导出的函数，也可以是类的方法）。
4. 对于 6.12 至 6.16，会直接检查你的应用和配置：测试时读取 `.env.test`（而不是 `.env`），测试时的 `dropSchema` 和 `synchronize`，`_test` 保护措施，每个测试前的 `TRUNCATE … RESTART IDENTITY`，`fileParallelism: false`，`coverage.include`/`exclude` 以及阈值 `lines: 80`（这个阈值不必达到：课程让你设置它，而不是超过它）。

那些要你故意破坏某样东西来阅读错误的练习（6.7、6.8、6.10…）仍要你自己勾选。如果你保留 6.11 的 `v1` 前缀，第 6 部分的测试会跟着使用它；第 3 至 5 部分的测试则不会。

## 第 7 部分：身份验证

第 7 部分的包已经在 `package.json` 中：`argon2`、`@nestjs/jwt`、`@nestjs/throttler`、`helmet`，以及附加练习的包（`@nestjs/passport`、`passport`、`passport-jwt`、`@types/passport-jwt`、`@clerk/backend`）。`npm install` 就够了（npm 可能会对 `argon2` 显示一个 `allow-scripts` 警告：这个包照样能用）。

**测试提供什么。** 它们用自己的 `JWT_SECRET` 和 `JWT_REFRESH_SECRET`（超过 32 个字符）以及 `THROTTLE_ACTIF=false` 启动你的应用。知道这些密钥，测试就能验证你的令牌签名，还能直接伪造令牌（过期的、篡改的、用其他密钥签名的），不用等待。它们 **通过你的路由** （`POST /api/auth/inscription`、`POST /api/auth/connexion`）注册和登录来获取令牌，并像课程一样用 SQL `UPDATE` 把账户改成 `vendeur` 或 `admin`。它们会在数据库中检查密码和 refresh token 都没有以明文存储（argon2 哈希）。

**限流** 是关闭的（`THROTTLE_ACTIF=false`），除了检查它的那些测试：每个测试启动自己的应用，因此计数器是全新的，并在不等一分钟结束的情况下检查第 6 次尝试（或第 101 次请求）。只要你的 `skipIf` 还没有读取 `process.env.THROTTLE_ACTIF`（7.19），你的身份验证路由在其他测试中就会返回 `429`：消息会提示你。

**对于你自己的测试** （`npm run test:e2e`），在你的 `.env.test` 中加入测试用的 `JWT_SECRET` 和 `JWT_REFRESH_SECRET`（绝不要用你 `.env` 里的），以及 `THROTTLE_ACTIF=false`。你的测试在第 7 部分不被评判（那是第 6 部分的任务）：但还是要写，课程要求写。

**不再通过的测试。** 从第 7 部分开始，第 5 和第 6 部分中启动你的应用的测试就无法在你的代码上通过了：它们启动应用时没有 `JWT_SECRET`（应用现在会拒绝启动），并且不带令牌调用你的路由（全局守卫就位后返回 `401`，7.8）。这很正常：运行 `npm run test:partie-7`。第 6 部分中评判你的单元测试的那些测试（6.1 至 6.6、6.15、6.16）保持绿色。第 7 部分的参考答案也只由第 7 部分的测试检查。同样，第 5 部分的 GraphQL 附加练习也不能原样运行了：课程中的守卫用 `switchToHttp()` 读取请求，而 GraphQL 请求没有这个。

**附加练习。** 只要 `src/` 中没有任何文件调用 `PassportStrategy(...)`，Passport 的测试（`bonus-passport.spec.ts`）就会被跳过；只要没有任何文件导入 `@clerk/backend`，Clerk 的测试（`bonus-clerk.spec.ts`）就会被跳过。和课程中一样，它们把你的策略（或者你的 `ClerkGuard`、你的 `ProfilClerk` 实体和你的 `ProfilsService`）装进一个独立的小测试模块。对于 Clerk，不需要任何账户：测试会生成一对 RSA 密钥，签发模仿 Clerk 的令牌，并通过 `CLERK_JWT_KEY` 把公钥交给你的守卫。真实账户（7.26）无法测试：那需要一个密钥和真实的会话令牌。

## 第 8 部分：请求的生命周期

不需要安装任何包：所有东西都来自 NestJS（和 RxJS，已经有了）。

**测试提供什么。** 和第 7 部分一样：它们自己的密钥（`JWT_SECRET`、`JWT_REFRESH_SECRET`），`THROTTLE_ACTIF=false`，通过你的路由注册并登录的账户，并用 SQL `UPDATE` 改成 `vendeur` 或 `admin`。店铺、商品和变体直接用你的实体写入；订单通过 `POST /api/commandes` 下单；订单的状态（8.7）和课程中一样用 SQL 修改。8.11 的内部字段名字随你取：它是 `Produit` 在第 3 至 7 部分的列之外新增的那一列。

**`{ data }`（8.13）。** 一旦你的全局拦截器就位，第 8 部分的测试读取 `body.data`；在那之前读取 `body`：两种情况都能工作。错误则保持过滤器的格式（8.14）。

**你的测试会被评判** ，和第 6 部分一样，前提是课程明确说了要测试什么：请求 ID（8.4）和错误格式（8.14）的测试，放在你提到 `X-Request-Id` 的 `test/**/*.e2e-spec.ts` 文件中；你的状态守卫（8.10）、内部字段拦截器（8.11）和过滤器（8.16）的测试，放在 `src/**/*.spec.ts` 中。它们必须通过，然后在你的类中被故意引入 bug 时失败（沿用了可疑的 ID，拒绝时消息里没有状态，没有装饰器的路由被拒绝，把荒谬的 ID 发给数据库，内部字段对所有人可见或从原始响应中被删除，`500` 中带有密钥，`4xx` 被写入日志…）。守卫和拦截器会在你的路由上被找到（`POST /api/commandes/:id/expedier`、`GET /api/produits` 和 `GET /api/produits/:id`）：它们的名字和文件随你定。你的 `.env.test` 没有提供的变量（`JWT_SECRET`…）会由测试提供。生命周期顺序（8.1 至 8.3）和日志（8.5）的测试不被评判：你自己运行它们。

**不再通过的测试。** 在 8.13 之后，几乎所有第 7 部分的测试（以及第 5、6 部分中启动你的应用的测试）都会失败：它们读取 `body.id` 或 `body.accessToken`，而这些现在在 `body.data` 里。这正是这个练习的目的；运行 `npm run test:partie-8`。在 8.15 之后，`409` 的消息不再是你的服务的消息（`Cette ressource existe déjà`）。第 6 部分中评判你的单元测试的那些测试（6.1 至 6.6、6.15、6.16）保持绿色。第 8 部分的参考答案只由第 8 部分的测试检查；它自己的端到端测试（在 `solutions/partie-8/test/` 中）已经适配了 `{ data }`。

## 第 9 部分：设计一个整洁的 API

`@nestjs/swagger` 已经在 `package.json` 中：`npm install` 就够了。

**测试提供什么。** 和第 7、8 部分一样：它们的密钥，通过你的路由登录的账户，用你的实体写入的商品、卖家和变体，通过 `POST /api/commandes` 下的订单。每个文件都从空数据库开始，并写入自己的数据集（分页用 25 个商品，9.12 用一个手工排好的排名…）：它们不假设任何初始数据。文档从你的 `configurerSwagger(app)` **返回** 的文档中读取（否则从 `/docs-json` 读取）；`main.ts` 会运行一次，以检查它是否发布了 `/docs`。版本控制必须在 `configurerApp` 中启用（测试会调用它，和 `main.ts` 一样）。

**`{ data }`（8.13）和分页。** 第 9 部分的参考答案保留了 8.13 的全局拦截器：所以 `GET /v2/api/produits` 返回 `{ "data": { "donnees": [...], "meta": {...} } }`，游标分页返回 `{ "data": { "donnees", "curseurSuivant" } }`。响应被包裹时，测试读取 `body.data`，否则读取 `body`：两种都可以。课程的测试则不带包裹（`r.body.donnees`）：那是狼人杀应用，它没有 8.13。参考答案也为这个包裹写了文档：`ApiPage` 描述的是 `{ data: { donnees, meta } }`（9.7 的题目要求这样）；测试接受带或不带 `data` 的文档。错误不被包裹（8.14 的格式，加上 9.13 的 `champs`）。另一个副作用：内部字段拦截器（8.11）现在收到的是一页数据，而不是数组；参考答案让它学会在 `donnees` 中隐藏 `prixAchat`（课程没有提到，第 9 部分的测试也不检查）。

**“以分为单位”的价格。** 题目 9.2 和 9.10 说价格以分为单位，但交易平台从第 5 部分起就以欧元存储价格（`numeric` 列，以文本返回：`"30.00"`）。参考答案在数据库中保留欧元，并以分为单位读取 `prixMin`/`prixMax`（`p.prix * 100 >= :prixMin`）；测试也接受以欧元读取的边界。`ProduitReponseDto` 中价格的类型不检查。

**可以自由选择的部分。** 排名（9.12）的字段名：只有 `rang` 是强制的；营业额可以是数字或文本，卖家可以用名字或 ID 表示；平局判定的标准由你决定，只要它总是给出相同的顺序。带有 `@ApiErreurs` 的三个路由（9.14）。v2 的默认顺序：如果你的列表不是已经从最新排到最旧，重复项测试（9.9）会使用 `?tri=id&ordre=desc`。上架商品的过滤只在 `GET /v2/api/produits` 上检查。

**搜索** （`?recherche=`，课程的 d 节）没有任何练习要求：只要 `GET /v2/api/produits` 拒绝这个参数，它的测试（`%` 和 `_` 的转义）就会被跳过（*skipped*）。

**你对契约的测试（9.15）会被评判** ，和第 6、8 部分一样：你那些调用 `toMatchFileSnapshot` 的 `test/**/*.e2e-spec.ts` 文件，会在你项目的副本中以 `CI=true` 运行（缺少参考文件会让测试失败，而不是自动创建它）：它们必须在你 **已提交** 的文件下通过，然后在文档中你的 `ProduitReponseDto` 的第一个字段被重命名时失败（变异修改的是已加载类的 `@ApiProperty` 元数据，从不修改你的文件）。只固定文档一部分（`document.info`）的测试经不住这个变异。如果你的文档是有意改变的，用 `-u` 重新运行你的端到端测试，并提交这个文件。

**不再通过的测试。** 和第 8 部分相比没有新情况：在 8.13 之后失败的第 6、7 部分的测试仍然失败，其他的保持绿色。8.14 中比较验证失败时各个键的测试接受 9.13 的 `champs`（并且只在 `400` 时）：`npm run test:partie-8` 在第 9 部分的参考答案上保持绿色。第 9 部分的参考答案只由第 9 部分的测试检查；它自己的测试（`solutions/partie-9/test/`，包括 `openapi.snapshot.json`）也能通过。

## 第 10 部分：上线部署

`@nestjs/terminus`、`ioredis` 和 `yaml`（用于在测试中读取你的 YAML 文件）已经在 `package.json` 中：`npm install` 就够了。你需要 **数据库和 Redis** ：`docker compose up -d`（仓库的 `compose.yaml` 现在会启动 `db` 和 `redis`）。一旦你在 10.7 中补全了 `compose.yaml`，Compose 会为 `${JWT_SECRET:?…}` 和其他必需变量读取你的 `.env`，即使是 `docker compose up -d db redis` 也一样：把它们保留在你的 `.env` 中。

**检查练习的三种方式。**

1. **由测试启动你的应用** ，和第 7 至 9 部分一样（它们的密钥、测试数据库和测试用的 Redis）：环境验证（直接调用）、不带 `.env` 加载 `data-source.ts`、真实 Redis 上的 `RedisThrottlerStorage`、重启后仍保留的计数器、数据库关闭（`destroy()`，和课程一样）然后 Redis 断开时的 `/sante/pret`、`trust proxy`（`X-Forwarded-For`）、`creerLogger` 和日志参数。
2. **你编译后的应用** ，像在生产环境中一样启动：在你项目的副本中运行 `nest build`（不会动你的 `dist/`），然后在单独的进程中运行 `node dist/main.js`，使用 `NODE_ENV=production` 并且 **没有任何 `.env` 文件** 。测试在这里检查拒绝启动（退出码 `1`，消息中列出变量名，拒绝 `NODE_ENV=prod`）、`/docs` 返回 `404`、JSON 日志（`params.requeteId`…）、没有 `.env` 时的 `npx typeorm migration:show -d dist/data-source.js`，以及优雅关闭：在 `GET /api/demo/longue` 期间发送的 `SIGTERM` 必须让请求以 `200` 完成。在容器之外，NestJS 会在请求完成后把信号重新发给自己：进程以这个 `SIGTERM` 结束（或者以退出码 `0` 结束），这很正常。如果你的项目无法编译，这些测试会先告诉你。
3. **你的部署文件** ，只读取，不执行任何东西：`Dockerfile`、`.dockerignore`、`compose.yaml`、`compose.prod.yaml` 和 `.github/workflows/*.yml`。服务的名字随你取：数据库是镜像为 PostgreSQL 的服务，Redis 是镜像为 Redis 的服务，迁移是命令中包含 `migration:run` 的服务，API 是剩下的那个服务。对于 workflow，“测试 job”是运行 `npm test`（或 `npm run test:partie-…`）的那个 job。

**真正运行 Docker（可选）。** `docker.spec.ts` 会构建你的镜像（`docker build`，一到三分钟），检查 `id`（不是 root）、`ls -a`（只有 `dist`、`node_modules`、`package.json`）、没有变量时的退出码 `1`、`docker image inspect`（只有 `NODE_ENV=production`）、TypeORM 命令行工具存在而 NestJS 的不存在，然后用 `docker compose config` 验证你的文件（不启动任何东西）。测试镜像最后会被删除，不会推送任何东西。如果 `docker info` 没有响应、在 CI 中（`CI` 或 `GITHUB_ACTIONS` 变量：它们从不在 GitHub 上运行），或者设置了 `TESTS_DOCKER=0`，这些测试会被 **跳过** （*skipped*）；`TESTS_DOCKER=1` 会强制运行它们。

**你的测试会被评判** ，和第 6、8、9 部分一样：你对 `validerEnvironnement` 的测试（10.1：`NOMBRE_MAX_PRODUITS` 的转换、必需的 `DB_HOST`、`NODE_ENV (isIn)`），你的 `src/journal.spec.ts`（10.11：生产环境中是文本、参数或上下文丢失、生产环境中写入了 `debug`、开发环境中是 JSON），你提到 `/sante/pret` 的端到端文件（10.10：就绪检查总是返回 `200`、`503` 中没有报告、存活检查会检查数据库、`/sante/pret` 上的 `X-Request-Id`）以及提到 `X-Forwarded-For` 的端到端文件（10.15：`trust proxy` 被关闭）。你的滥用测试文件（任何写了 `THROTTLE_ACTIF = 'true'` 的端到端文件）会 **连续运行两次** ：如果每个测试前没有 `flushdb()`，第二次会失败（10.8）。`REDIS_HOST` 和 `REDIS_PORT` 是强制指定的（和 `DB_*` 一样）；其余的来自你的 `.env.test`，缺少的会由测试提供。

**Redis 会被清空。** 和课程中的 `beforeEach` 一样，重新启用限流的测试会清空测试用的 Redis（`FLUSHDB`）：不要在里面存任何重要的东西。第 7 部分的滥用测试如果能连上 Redis，也会清空它（否则计数器还在内存中）。

**需要你自己完成的部分。** 去掉 `reflect-metadata` 并记下错误（10.1）；没有 `@IsIn` 的版本和 `curl -i`（10.2）；修复之前的 `ENOENT` 错误（10.3）；`docker build`、`docker images` 的大小和朴素版本（10.4）；`CACHED`、时间和上下文的大小（10.5）；`Dockerfile.fuite`、`docker history`、`docker rmi` 和镜像中的 `npm run migration:run`（10.6）；所有用 `docker compose` 启动的内容：`ps`、`\dt`、`No migrations are pending`（10.7），`docker compose restart api` 之后的 `429`（10.8），三种故障和时间差（10.9），`healthy`/`unhealthy` 状态（10.10），`docker compose logs api | grep`（10.11），`docker compose stop`、`-t 2` 和退出码（10.12）；修正 8.5 的测试（10.11，不评判）；push、Actions 标签页、actionlint 和有问题的迁移（10.13）；Packages 标签页、`docker pull`、`id` 和 pull request（10.14）；`compose.prod.yaml` 的 `pull`/`up -d` 和 `curl http://127.0.0.1:3000/sante/pret`（10.15）。

**你的 fork 的 CI。** 仓库的 workflow 现在在它的两个 job 中都会启动一个 Redis（`REDIS_HOST: localhost`）。在 10.13 中，你在测试之前加上 `npm run build` 和迁移。在 10.14 中，你的 `image` job 依赖（`needs`）测试 job：但 `npm test` 会运行 **所有** 部分，包括那些在你的最终代码上已经无法通过的部分，而 `exercices` job 设置了 `continue-on-error: true`。所以第 10 部分的参考答案在这个 job 中运行 `npm run test:partie-10`，不带 `continue-on-error`，这样 `needs` 才有意义。它还加入了 `ProfilClerk`（附加练习 7.25）的迁移，这是 `migration:generate --check` 要求的：端到端测试用 `synchronize` 创建了这个表，但从来没有任何迁移创建过它。

**不再通过的测试。** 第 8 和第 9 部分没有新情况：它们的测试在第 10 部分的参考答案上都能通过。第 3 至 7 部分中那些在第 9 部分的参考答案上就已经失败的测试仍然失败，并且只有它们失败。第 10 部分的参考答案只由第 10 部分的测试检查；它自己的测试（`solutions/partie-10/test/`，包括契约的参考文件，已用 `/sante/pret` 和 `/api/demo/longue` 更新）也能通过。

## 第 11 部分：进阶

第 11 部分的包已经在 `package.json` 中：`@nestjs/websockets`、`@nestjs/platform-socket.io`、`socket.io-client`（用于测试）、`@nestjs/bullmq`、`bullmq`、`@socket.io/redis-adapter`，以及用于附加练习 e 的 `stripe`。`npm install` 就够了（npm 可能会对 `msgpackr-extract` 显示一个 `allow-scripts` 警告，它是 BullMQ 的一个可选加速器：没有它，BullMQ 照样能用）。你需要 **数据库和 Redis** （`docker compose up -d`），和第 10 部分一样。

**测试提供什么。** 和第 7 部分以来一样：它们的密钥，通过你的路由注册并登录、用 SQL 改成 `vendeur` 或 `admin` 的账户，用你的实体写入的店铺、商品和变体，通过 `POST /api/commandes` 下的订单（使用买家的令牌）。另外还有：`DELAI_PAIEMENT_MS=3600000`（测试期间没有订单会过期，除了那些设为 200 ms、5 s 或 0 的测试），以及 `WEBHOOK_SECRET`，测试用它为自己的投递签名。你的应用以 `rawBody: true` 创建，就像课程让你在测试中重复做的那样（11.13），然后监听一个 **空闲端口** ：真正的 `socket.io-client` 客户端通过 WebSocket 连接它，使用 `io(url, { auth: { jeton } })`（如果你从 `auth.token` 和 `Authorization` 请求头读取，令牌也在那里）。所以你的 gateway 必须挂在 API 的服务器上（`@WebSocketGateway()` 不带端口号；可以使用 `namespace`），而 `RedisIoAdapter` 必须在 `configurerApp` 中接入（11.9），测试会在那里找到它。

**等待事件，绝不随便延时。** 一个期望的事件有 3 到 5 秒的时间到达；超过这个时间，消息会说缺了哪个事件以及原因。为了检查某个客户端 **什么都没收到** ，测试会让你的服务器给这个客户端发最后一条消息，并等待它到达：socket.io 按顺序投递，所以你的代码在此之前发出的所有消息都已经到了（这就是课程中的往返，只是在服务器端完成）。任务在 Redis 中等待（`QueueEvents`），不管是哪个 worker 或哪个实例处理它们。你的队列会在你的应用中被找到， **不管它们叫什么名字** ，并在每个测试前被清空（`obliterate`）：不要在里面存任何东西。为了不用等一个小时就执行一次过期，测试会提前执行这个任务（`job.promote()`）。

**重启（11.9）。** 在测试中，你的应用每次启动都会清空数据库（`dropSchema`，6.12）：过期任务对应的订单会随之消失，任务会返回 `'ignoré'`。所以测试会在新应用启动之后、任务时间到之前，把订单和它的买家按原样放回数据库。它先在应用停止时检查任务仍在 Redis 中等待。对于两个实例，两个应用在同一个进程中运行；第一个应用的 worker 被暂停（`worker.pause()`）。

**可以自由选择的部分。** `commande:creee` 中 `produit` 的形式（名字、ID，或者带有其中之一的对象）；11.6 确认中的元素（`commandeId` 或 `id`，以及它们的 `lignes`）；你的队列和文件的名字；`Commande` → `Compte` 关系的名字（11.5）；保存导入失败原因的字段（11.11：测试在响应中查找 `job.failedReason`）；对未知订单的响应（11.15：`200` 或 `4xx`，绝不能是 `500`）。HTTP 响应可以被包裹（`{ data }`，8.13），也可以不包裹。

**附加练习。** 只要 `src/` 中没有任何路由包含 `imports`，任务队列的测试（`bonus-imports.spec.ts`）就会被跳过（*skipped*）；只要没有任何文件导入 `stripe`，webhook 的测试（`bonus-webhooks.spec.ts`）就会被跳过。为了让 **某一次** 写入失败（11.11 的第三个商品，11.15 的付款），测试在 PostgreSQL 本身中制造一个故障（一个触发器，之后会删除）：不管你的代码怎么写入（Repository（仓库）、事务、课程中的 `vi.spyOn`），都不会被改动。不需要 Stripe 账户：投递由测试用 `generateTestHeaderString` 签名，其中一个带有空格（只有 **原始** 请求体的签名是正确的）。`main.ts` 会运行一次，以检查它的 `rawBody: true`。

**需要你自己完成的部分。** 类型化接口（11.1：运行时无法检查）；没有过滤器的尝试、测试的错误和 `exception` 事件的内容（11.2）；去掉 `getType() !== 'http'` 这一行，再去掉 `cors` 选项，记下发生了什么（11.3）；去掉订单行的过滤，看着 **你的** 测试失败（11.5）；ID `expiration:12` 和它的错误（11.7）；`file.remove(…)` 对未知 ID 返回什么，以及为什么用 `getJob`（11.8）；没有适配器时你的测试的错误（11.9）；你关于 `removeOnComplete` 的那句话（11.12）；没有 `rawBody` 时的消息，没有去重时第二次投递的状态（11.13、11.14）；你关于未知订单的那句话（11.15）。 **你自己的测试** （课程在每个练习中都要求写）在这一部分不被评判：还是要写，参考答案的测试（`solutions/partie-11/test/`）可以给你启发。

**全局守卫。** a 节中的修正（在你的 `AuthGuard` 开头加上 `if (contexte.getType() !== 'http') return true;`）是必不可少的：没有它，gateway 的每个事件都会在守卫中崩溃。它有一个需要了解的副作用：GraphQL 请求（第 5 部分的附加练习）也不是 `http`（`getType()` 的值是 `'graphql'`）；它现在可以 **不带令牌** 通过守卫。参考答案保留了课程的这一行为；如果你保留 GraphQL 附加练习，请单独处理这个上下文。

**不再通过的测试。** 没有新情况：在第 11 部分的参考答案上，第 8、9 和 10 部分的测试全部通过，第 3 至 7 部分中那些在第 10 部分的参考答案上就已经失败的测试仍然失败，并且只有它们失败。对于你的代码，有三个陷阱：

- 如果你的环境验证 **要求** `DELAI_PAIEMENT_MS` 或 `WEBHOOK_SECRET`，10.1 的测试会失败，因为它们调用验证时用的是……第 10 部分的完整环境。给延迟一个默认值，并像课程一样，在使用密钥时再用 `getOrThrow` 读取它（其他测试会提供这两个变量）；
- `configurerApp` 现在会读取配置（Redis 的地址，用于 `RedisIoAdapter`）：一个装载不带 `ConfigModule` 的小模块的端到端测试（第 6 部分的 `test/prix.e2e-spec.ts`）不能再调用它了。像参考答案一样，在这个模块中加上 `ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })`；
- 课程中的适配器用 `quit()` 关闭它的 Redis 连接，即使这些连接还在建立中（应用刚启动就被停止，很多测试都这样做）：等待中的订阅会被拒绝（`Unhandled Rejection: Connection is closed.`），Vitest 会把这些错误算到你的测试头上，包括第 9 和第 10 部分评判的那些测试。参考答案会等每个连接建立完成后再关闭它（`redis-io.adapter.ts`）；第 11 部分的测试则会等适配器准备好之后再继续。

第 11 部分的参考答案只由第 11 部分的测试检查，它的 workflow 运行 `npm run test:partie-11`。它自己的测试（`solutions/partie-11/test/`）也能通过：契约的参考文件已用导入路由更新（webhook 由服务提供商调用，用 `@ApiExcludeController()` 排除在文档之外）。和课程代码有两处不同，已在注释中说明：`marquerPayee(id, base?)` 接受 webhook 事务的管理器（11.14），这样付款和事件记录会一起回滚；以及上面提到的适配器关闭。在它的测试中，`DELAI_PAIEMENT_MS` 只在加载 `AppModule` 时读取一次：所以定时器的测试用 `job.promote()` 提前执行任务，而不是修改延迟。

其他部分会随着课程的编写陆续加入。
