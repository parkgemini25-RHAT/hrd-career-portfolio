# HRD Career Portfolio

박창윤님의 HRD 중심 커리어와 포트폴리오를 함께 운영하는 Next.js 앱입니다.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Vercel

## Features

- 커리어 우선형 에디토리얼 포트폴리오
- 회사 작업 / 개인 작업 분리
- 회사 작업 summary-only 공개 정책
- 코드 기반 수동 업데이트
- `/admin`에 운영 가이드 제공
- 프로젝트별 OG 이미지와 sitemap/robots 제공

## Local setup

1. 의존성 설치

```bash
npm install
```

2. 환경변수 파일 생성

```bash
cp .env.example .env.local
```

3. 개발 서버 실행

```bash
npm run dev
```

## Content updates

- 프로젝트, 링크, 경력 데이터는 `src/lib/site-content.ts`에서 직접 수정합니다.
- 새 프로젝트는 `seedProjects`에 추가합니다.
- 공개 링크는 `seedArtifacts`에 추가합니다.
- 회사 작업은 `visibility: "summary_only"`로 유지합니다.

## Notes

- `.env.local`의 `NEXT_PUBLIC_SITE_URL` 값을 실제 배포 도메인으로 맞추면 OG와 sitemap이 같은 도메인을 사용합니다.
