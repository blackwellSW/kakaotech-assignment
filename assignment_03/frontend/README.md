# Daily Archive — Next.js + FastAPI 마이그레이션

React(Vite)로 구현한 Todo 앱 - Daily Archive를 Next.js App Router + FastAPI 풀스택 구조로 마이그레이션하는 과제입니다.

## 기술 스택

- Next.js v15+ (App Router)
- React v18+
- TypeScript v5
- Tailwind CSS v4
- FastAPI + Uvicorn
- SQLAlchemy + SQLite
- Pydantic v2

## 실행 방법

```bash
# 백엔드
cd backend
.venv\Scripts\activate
uvicorn main:app --reload
# → http://localhost:8000

# 프론트엔드
cd frontend
npm run dev
# → http://localhost:3000
```

## 프로젝트 구조

```
assignment_03/
├── frontend/
│   └── app/
│       ├── api/todos/
│       │   ├── route.ts            # API Route — 백엔드 프록시 (GET, POST)
│       │   └── [todoId]/route.ts   # API Route (PUT, DELETE)
│       ├── todos/
│       │   ├── page.tsx            # 목록 페이지 (Server Component)
│       │   ├── SearchBar.tsx       # 검색창 (Client Component)
│       │   ├── new/page.tsx        # 생성 페이지 (Client Component)
│       │   ├── [todoId]/page.tsx   # 수정 페이지 (Client Component)
│       │   ├── loading.tsx         # 로딩 화면 (Server Component)
│       │   └── error.tsx           # 에러 화면 (Client Component)
│       ├── actions.ts              # 데이터 페칭 로직
│       ├── layout.tsx
│       └── page.tsx                # 루트 → /todos redirect
└── backend/
    └── main.py                     # FastAPI + SQLAlchemy + CRUD 엔드포인트
```

## Server / Client Component 구분

- **Server Component** (기본값): 데이터 페칭만, 인터랙션 없음
- **Client Component** (`'use client'`): useState, onClick 등 인터랙션 필요

| 파일 | 종류 | 이유 |
|------|------|------|
| `todos/page.tsx` | Server | 목록 조회만 |
| `todos/SearchBar.tsx` | Client | 입력 + 라우팅 |
| `todos/new/page.tsx` | Client | 입력 폼 |
| `todos/[todoId]/page.tsx` | Client | 수정 폼 |
| `todos/loading.tsx` | Server | UI 표시만 |
| `todos/error.tsx` | Client | Next.js 규칙상 필수 |

## 2차 과제와의 차이점

| 항목 | 2차 (React + Vite) | 3차 (Next.js + FastAPI) |
|------|-------------------|------------------------|
| 데이터 저장 | localStorage | FastAPI + SQLite |
| 렌더링 | CSR (전부 클라이언트) | Server / Client Component 구분 |
| 라우팅 | 없음 (단일 페이지) | 파일 기반 App Router |
| 상태 관리 | useState + useEffect | URL 파라미터 + 서버 페칭 |
| 환경변수 | 없음 | .env.local로 분리 |

---

## 구현 내용

### 1. Todo CRUD (FastAPI + Next.js)

- [x] FastAPI로 GET / POST / PUT / DELETE 엔드포인트 구현
- [x] 입력창과 추가 버튼으로 새 Todo 생성
- [x] 생성된 Todo를 목록 형태로 표시
- [x] 각 항목 수정 / 완료 처리 / 삭제
- [x] 완료된 Todo는 텍스트에 취소선 표시
- [x] API Route(`route.ts`)로 백엔드 프록시, `actions.ts`로 데이터 페칭
- [x] `.env.local`로 URL 환경변수 분리

**관련 파일:** `backend/main.py`, `app/actions.ts`, `app/api/todos/`, `app/todos/`

---

### 2. 서버 기반 상태별 필터링

- [x] 전체 / 진행 중 / 완료 필터 탭
- [x] 필터 상태를 URL 파라미터(`?filter=active`)로 관리
- [x] FastAPI 쿼리 파라미터로 서버에서 필터링 처리

**관련 파일:** `app/todos/page.tsx`, `backend/main.py`

---

### 3. 서버 기반 Todo 검색

- [x] 키워드 검색창
- [x] 검색어를 URL 파라미터(`?search=키워드`)로 관리
- [x] 필터 + 검색 동시 적용(`?filter=active&search=키워드`)
- [x] FastAPI에서 키워드 포함 항목 조회

**관련 파일:** `app/todos/SearchBar.tsx`, `app/todos/page.tsx`, `backend/main.py`

---

### 4. 주간 뷰 (1·2차 디테일 포팅)

선택한 날짜를 URL 파라미터(`?date=`)로 관리해 필터·검색과 동일한 서버 기반 패턴으로 구현한다.
목록은 선택한 하루(filter·search 적용), 날짜별 개수 뱃지는 그 주 7일 전체(filter 무시)로 데이터가 나뉘어 fetch 2번으로 처리한다.

- [x] 주간 뷰 상단에 연도·월 표시
- [x] 한 주 7일 날짜 표시, 날짜 클릭 시 해당 날짜 Todo만 표시
- [x] 이전 주 / 다음 주 / Today 이동
- [x] 각 날짜에 Todo 개수 뱃지 표시
- [x] 오늘 / 선택 날짜 강조, 요일 색상(일=빨강, 토=파랑)
- [x] 선택 날짜를 URL 파라미터(`?date=`)로 관리
- [x] FastAPI에 `date` 파라미터 + 주간 카운트 조회(`?start=&end=`) 추가

**관련 파일:** `app/todos/WeekNav.tsx`, `app/todos/page.tsx`, `app/actions.ts`, `backend/main.py`

---

### 5. 입력 / 수정 UX 디테일 (1·2차 디테일 포팅)

- [x] 빈 입력값 제출 시 안내 메시지 표시
- [x] 엔터키로 추가 / 저장
- [x] 다시 입력하면 안내 메시지 자동 숨김

**관련 파일:** `app/todos/new/page.tsx`, `app/todos/[todoId]/page.tsx`
