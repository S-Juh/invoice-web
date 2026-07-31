# 노션 견적서 웹 조회 서비스

노션(Notion)에서 작성·관리하는 견적서를 별도 로그인 없이 고유 링크(URL)로 클라이언트에게 공유하고, 브라우저 인쇄 기능을 통해 PDF로 저장할 수 있게 하는 웹 서비스입니다.

## 🎯 프로젝트 개요

- **목적**: 노션 문서를 그대로 노출하지 않고, 신뢰할 수 있는 별도의 견적서 웹페이지로 클라이언트에게 전달
- **범위**: 로그인 없는 견적서 조회 및 인쇄 기반 PDF 저장 (MVP)
- **사용자**: 노션에서 견적서를 작성하는 내부 담당자, 링크로 견적서를 확인하는 클라이언트

자세한 요구사항은 [`docs/PRD.md`](./docs/PRD.md)를 참고하세요.

## 🛠️ 기술 스택

- Framework: Next.js 15.5.3 (App Router)
- Runtime: React 19
- Language: TypeScript
- Styling: TailwindCSS v4 + shadcn/ui
- Notion 연동: `@notionhq/client` (서버 사이드 전용)

## 🚀 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

### 환경 변수

루트에 `.env` 파일을 만들고 아래 값을 채워주세요 (커밋되지 않습니다):

```
NOTION_TOKEN=
```

## 📖 문서

- [PRD 문서](./docs/PRD.md) - 상세 요구사항
- [개발 가이드](./CLAUDE.md) - 개발 지침
