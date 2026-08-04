# AI Agent 개발 표준 — invoice-web

> 이 문서는 AI Agent(Claude Code)가 이 저장소에서 작업할 때 반드시 지켜야 할 **프로젝트 전용** 규칙만 담는다.
> Next.js/React/Tailwind 등 일반 개발 지식은 `docs/guides/*.md`에 이미 있으므로 여기서 반복하지 않는다.

## 1. 프로젝트 목표와 현재 구현 상태

### 무엇을 만드는가

- 노션(Notion)에 작성된 견적서 데이터를 `/quotes/[slug]` 고유 URL로 로그인 없이 웹에서 조회하게 하는 MVP.
- 상세 요구사항의 단일 출처(Source of Truth)는 `docs/PRD.md`, 진행 상태의 단일 출처는 `docs/ROADMAP.md`이다.
- 새 기능을 구현하기 전에 반드시 `docs/PRD.md`(요구사항)와 `docs/ROADMAP.md`(현재 어느 Task까지 완료됐는지)를 먼저 읽는다.

### 현재 실제 구현 상태 (문서 예시와 실제 코드가 다를 수 있음에 주의)

- `src/app/`에는 `page.tsx`, `layout.tsx`, `globals.css`만 존재한다. `/quotes/[slug]` 라우트, `/login`, `/signup` 등은 **아직 없다**.
- `docs/guides/project-structure.md`에 나오는 `login/`, `signup/`, `src/hooks/` 등은 스타터 템플릿의 예시 구조일 뿐 실제 코드가 아니다. 이 프로젝트는 **로그인/회원가입 기능 자체를 만들지 않는다** (PRD 5장 비범위 명시). 이 예시를 보고 로그인 기능을 구현하지 말 것.
- Notion 연동(`@notionhq/client`), `src/types/quote.ts`, 견적서 조회 모듈은 아직 미구현이다. `npm ls @notionhq/client` 또는 `package.json`으로 실제 설치 여부를 먼저 확인한 뒤 작업할 것.

## 2. 필수 지켜야 할 프로젝트 제약 (PRD 기준)

- **PDF 생성**: 서버사이드 PDF 라이브러리(react-pdf, puppeteer 등) 도입 금지. `window.print()` + `@media print` CSS만 사용한다.
- **인증 없음**: 로그인/회원가입/세션 관리 코드를 추가하지 않는다. `/quotes/[slug]`는 인증 없이 접근 가능해야 한다.
- **slug 보안**: `slug`는 추측 불가능한 값(UUID 등)이어야 하며, 잘못되거나 존재하지 않는 slug로 접근 시 다른 견적서의 정보가 조금이라도 노출되면 안 된다. 에러 페이지는 견적서 존재 여부를 유추할 수 있는 정보를 포함하지 않는다.
- **NOTION_TOKEN**: 서버 전용 값이다. Server Component/Server Action에서만 읽고, `NEXT_PUBLIC_` 접두사를 붙이거나 클라이언트 컴포넌트로 전달하지 않는다.

## 3. 다중 파일 연동 규칙 (반드시 함께 수정)

- **새 환경변수 추가 시**: `src/lib/env.ts`의 `envSchema`(zod)에 항목을 추가하고 `env` export에도 반영해야 한다. 스키마에 없는 `process.env.*`를 코드에서 직접 읽지 않는다.
- **`docs/PRD.md` 또는 `docs/ROADMAP.md`의 파일 경로·제목을 변경할 경우**: `CLAUDE.md`의 "개발 가이드" 섹션에 있는 링크(`@/docs/ROADMAP.md`, `@/docs/PRD.md`, `@/docs/guides/*.md`)도 함께 수정한다.
- **Task(견적서 라우트, Notion 연동 등)를 완료했을 때**: `docs:update-roadmap` 스킬(`/update-roadmap`)로 `docs/ROADMAP.md`의 체크박스와 "진행 상황"을 갱신한다. 코드만 고치고 로드맵을 방치하지 않는다.
- **새 shadcn/ui 컴포넌트가 필요할 때**: 코드에서 바로 import하지 말고 먼저 `npx shadcn@latest add <component>`로 설치한다. 현재 설치된 컴포넌트는 `src/components/ui/`의 badge, button, card, checkbox, dropdown-menu, input, label, separator, sheet, sonner뿐이다. `docs/guides/forms-react-hook-form.md`의 `Form`, `Textarea`, `Select` 예시 컴포넌트는 아직 설치되어 있지 않으므로, 폼을 구현하려면 해당 컴포넌트부터 추가해야 한다.

## 4. NOTION_TOKEN의 두 가지 용도 — 혼동 금지

- `.mcp.json`의 `notionApi` MCP 서버가 사용하는 `NOTION_TOKEN`은 **Claude Code(AI Agent) 도구용**이며 `.claude/agents/docs/notion-prd-generator.md` 에이전트가 `mcp__notionApi__*` 도구로 접근할 때 쓰인다.
- 반면 애플리케이션 코드(`@notionhq/client`, Server Action)에서 서버가 견적서 데이터를 조회할 때 쓰는 `NOTION_TOKEN`은 `src/lib/env.ts`를 통해 별도로 관리되는 **런타임 서버 환경변수**다.
- 둘은 값이 같은 노션 인테그레이션 토큰을 가리킬 수 있지만, 설정 위치(`.mcp.json` env vs `.env`/`src/lib/env.ts`)와 목적이 다르다. 앱 코드 작업 시 `.mcp.json`을 수정하지 않는다.

## 5. 이 저장소의 전용 서브에이전트 활용 기준

작업 성격이 아래에 해당하면 직접 구현하기 전에 해당 서브에이전트 사용을 고려한다 (`.claude/agents/`):

- 페이지/라우팅/레이아웃 구조 설계 → `dev/nextjs-app-developer`
- 코드 구현 직후 리뷰 → `dev/code-reviewer` (한국어로 리뷰, `CLAUDE.md` 표준 기준)
- 순수 UI 마크업 작업 → `dev/ui-markup-specialist`
- 작업 계획 수립 → `dev/development-planner`
- Notion 페이지/데이터베이스 조회·검색·생성·수정(진행 상황 요약 포함) → `docs/notion-prd-generator` ("작업" DB의 database_id는 해당 에이전트 정의에 이미 기록되어 있음)
- PRD 작성/검증 → `docs/prd-generator`, `docs/prd-validator`

## 6. 커밋/검증 워크플로우 특이사항

- `.husky/pre-commit` + `lint-staged`가 커밋 시 변경된 `*.{js,jsx,ts,tsx}`에 `eslint --fix`+`prettier --write`, `*.{json,css,md}`에 `prettier --write`를 자동 실행한다. 커밋 전에 수동으로 포맷을 맞출 필요는 없지만, 작업 완료 기준은 여전히 `npm run check-all`(typecheck+lint+format:check) 통과와 `npm run build` 성공이다.
- `shrimp_data/`는 `shrimp-task-manager` MCP의 로컬 작업 데이터 디렉터리(`.mcp.json`의 `DATA_DIR`)이며 Git 추적 여부를 임의로 바꾸지 않는다.

## 7. 금지 사항 요약

- `docs/guides/project-structure.md`의 login/signup 예시를 근거로 인증 기능을 만들지 말 것.
- PDF를 서버에서 생성하는 라이브러리를 추가하지 말 것.
- `src/lib/env.ts`를 거치지 않고 `process.env`를 직접 참조하지 말 것.
- 설치되지 않은 shadcn/ui 컴포넌트를 이미 있다고 가정하고 import하지 말 것 — 먼저 `src/components/ui/` 실제 파일 목록을 확인할 것.
- Task 완료 후 `docs/ROADMAP.md` 갱신을 생략하지 말 것.
