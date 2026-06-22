# Daily Archive — Assignment 03

React(Vite) 기반 Todo 앱을 Next.js App Router + FastAPI 풀스택 구조로 마이그레이션하는 과제입니다.

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | Next.js v15+, React v18+, TypeScript v5, Tailwind CSS v4 |
| Backend | FastAPI, Uvicorn, SQLAlchemy, SQLite, Pydantic v2 |
| 통신 | Axios, Next.js API Route (route.ts) |

---

## 프로젝트 구조

assignment_03/
├── frontend/
│   ├── app/
│   │   ├── api/todos/
│   │   │   └── route.ts          # API Route — 백엔드 프록시
│   │   ├── todos/
│   │   │   ├── [todoId]/
│   │   │   │   └── page.tsx      # Todo 수정 페이지 (Client Component)
│   │   │   ├── new/
│   │   │   │   └── page.tsx      # Todo 생성 페이지 (Client Component)
│   │   │   ├── error.tsx         # 에러 화면 (Client Component)
│   │   │   ├── loading.tsx       # 로딩 화면 (Server Component)
│   │   │   └── page.tsx          # Todo 목록 페이지 (Server Component)
│   │   ├── actions.ts            # Server Actions — CRUD 로직
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              # 루트 → /todos redirect
│   ├── .env.local
│   └── ...
│
└── backend/
├── main.py                   # FastAPI + SQLAlchemy + CRUD 엔드포인트
├── requirements.txt
└── .env.local


---

## 2차 과제와의 차이점

| 항목 | 2차 (React + Vite) | 3차 (Next.js + FastAPI) |
|------|-------------------|------------------------|
| 데이터 저장 | localStorage | FastAPI + SQLite |
| 렌더링 | CSR (전부 클라이언트) | Server / Client Component 구분 |
| 라우팅 | 없음 (단일 페이지) | 파일 기반 App Router |
| 상태 관리 | useState + useEffect | Server Actions + fetch |
| 환경변수 | 없음 | .env.local로 분리 |

---

## Server / Client Component 구분 기준

- **Server Component** (기본값): 데이터 패칭만 하고 인터랙션 없음
- **Client Component** (`'use client'` 선언 필요): useState, onClick 등 인터랙션 필요

| 파일 | 종류 | 이유 |
|------|------|------|
| `todos/page.tsx` | Server | 목록 조회만, 인터랙션 없음 |
| `todos/new/page.tsx` | Client | 입력 폼, useState 필요 |
| `todos/[todoId]/page.tsx` | Client | 수정 폼, useState 필요 |
| `todos/loading.tsx` | Server | UI 표시만 |
| `todos/error.tsx` | Client | Next.js 규칙상 필수 |

---

## 구현 계획 체크리스트

### Step 0 — 전체 구조 잡기
- [ ] frontend / backend 디렉토리 분리 생성
- [ ] 2차 과제 기능 중 프론트/백엔드 역할 분리 정리

### Step 1 — 프론트엔드 세팅
- [ ] Next.js 프로젝트 생성 (App Router, TypeScript, Tailwind CSS v4)
- [ ] `localhost:3000` 정상 동작 확인

### Step 2 — 백엔드 세팅
- [ ] 가상환경 생성 및 패키지 설치
- [ ] FastAPI 기본 서버 실행
- [ ] `localhost:8000` 정상 동작 확인

### Step 3 — FastAPI CRUD API 구현
- [ ] Todo 모델 정의 (text, is_completed, date)
- [ ] Pydantic 스키마 작성 (TodoCreate, TodoUpdate, TodoResponse)
- [ ] CORS 미들웨어 설정
- [ ] GET / POST / PUT / DELETE 엔드포인트 구현
- [ ] `localhost:8000/docs` 에서 4개 엔드포인트 확인

### Step 4 — Next.js 페이지 구현
- [ ] `app/page.tsx` — /todos로 redirect
- [ ] `app/todos/loading.tsx` — 로딩 UI
- [ ] `app/todos/error.tsx` — 에러 UI
- [ ] `app/todos/page.tsx` — 목록 페이지 (Server Component)
- [ ] `app/todos/new/page.tsx` — 생성 페이지 (Client Component)
- [ ] `app/todos/[todoId]/page.tsx` — 수정 페이지 (Client Component)

### Step 5 — API Route + 프론트-백엔드 연동
- [ ] `app/api/todos/route.ts` 작성 (GET, POST 프록시)
- [ ] `app/api/todos/[todoId]/route.ts` 작성 (PUT, DELETE 프록시)
- [ ] `app/actions.ts` 작성 (Server Actions)
- [ ] 목록 조회 / 생성 / 수정 / 삭제 전체 연동 확인

### Step 6 — 환경변수 설정
- [ ] `frontend/.env.local` 작성
- [ ] `backend/.env.local` 작성
- [ ] 하드코딩된 URL 제거 확인
- [ ] `.gitignore`에 `.env.local` 포함 여부 확인

---

## 도전 미션 체크리스트

### 도전 1 — 서버 기반 상태별 필터링
- [ ] 전체 / 진행 중 / 완료 필터 탭 구현
- [ ] 필터 상태를 URL 파라미터(`?filter=active`)로 관리
- [ ] FastAPI에서 쿼리 파라미터로 필터링 처리

### 도전 2 — 서버 기반 Todo 검색
- [ ] 키워드 검색창 구현
- [ ] 검색어를 URL 파라미터(`?search=키워드`)로 관리
- [ ] 필터 + 검색 동시 적용(`?filter=active&search=키워드`)
- [ ] FastAPI에서 키워드 포함 항목 조회

---

## 제출 전 최종 체크리스트

### 기능 구현
- [ ] 필수 기능이 모두 구현되어 있다
- [ ] README.md에 구현한 기능에 대한 설명을 작성했다
- [ ] 예외 상황에서도 오류 없이 동작한다 (빈 입력값 제출, 데이터 없는 상태 등)
- [ ] 새로고침 후에도 데이터가 유지되거나 의도한 대로 초기화된다

### 코드 품질
- [ ] 불필요한 `console.log`, 주석 처리된 코드가 제거되어 있다
- [ ] 변수명과 함수명이 역할을 명확히 나타낸다
- [ ] 중복 코드가 없고, 반복되는 로직은 함수로 분리되어 있다
- [ ] 들여쓰기와 코드 포맷이 일관되게 유지되어 있다

### UI/UX
- [ ] 모든 기능이 UI 상에서 명확하게 인지 가능하다
- [ ] 빈 상태(데이터 없음)에 대한 화면 처리가 되어 있다

### 브라우저 검증
- [ ] 크롬 기준 콘솔에 에러가 없다
- [ ] 주요 기능을 직접 클릭하며 E2E 흐름을 확인했다

### 프로젝트 구조
- [ ] 파일과 디렉토리 구조가 정리되어 있다
- [ ] 불필요한 파일이 포함되어 있지 않다 (node_modules, .DS_Store 등)

---

## 실행 방법

```bash
# 백엔드
cd backend
.venv\Scripts\activate
uvicorn main:app --reload

# 프론트엔드
cd frontend
npm run dev
