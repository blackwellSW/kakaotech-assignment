# Todo App — React 마이그레이션

Vanilla JS로 구현한 Todo 앱 - Daily Archive를 React Function Component 구조로 마이그레이션하는 과제입니다.

## 기술 스택

- React v18+
- Vite v5.x
- Tailwind CSS v4.x
- Web Storage API (localStorage)

## 실행 방법

```bash
npm install
npm run dev
# → http://localhost:5173
```

## 컴포넌트 구조

```
src/
├── App.jsx              # 전체 상태 관리 (todoList, selectedDate, currentFilter 등)
└── components/
    ├── WeekNav.jsx      # 주간 뷰, 년/월 표시, 날짜 선택
    ├── TodoInput.jsx    # 입력창, 추가 버튼, 빈값 안내 메시지
    ├── FilterTabs.jsx   # 전체 / 진행 중 / 완료 필터 탭
    ├── TodoList.jsx     # Todo 목록 렌더링
    └── TodoItem.jsx     # Todo 항목 (수정 / 완료 / 삭제)
```

---

## 마이그레이션 계획

### 1. Todo CRUD 마이그레이션

- [ ] 텍스트 입력창과 추가 버튼으로 새로운 Todo 생성
- [ ] 입력값이 비어있는 경우 Todo가 생성되지 않고 안내 메시지 표시
- [ ] 생성된 Todo는 목록 형태로 화면에 표시
- [ ] 각 Todo 항목에 수정 / 완료 처리 / 삭제 기능
- [ ] 완료 처리된 Todo는 텍스트에 취소선 표시
- [ ] `prompt()` 대신 인라인 입력창으로 수정 UI 구현

**관련 컴포넌트:** `App.jsx`, `TodoInput.jsx`, `TodoList.jsx`, `TodoItem.jsx`

---

### 2. 상태별 필터링 마이그레이션

- [ ] 전체 / 진행 중 / 완료 필터 탭으로 원하는 Todo만 표시
- [ ] 현재 선택된 필터 탭은 시각적으로 구분
- [ ] 필터 상태는 `useState`로 관리
- [ ] 탭 전환 후 새 Todo를 추가해도 필터 상태 유지

**관련 컴포넌트:** `App.jsx`, `FilterTabs.jsx`

---

### 3. 주간 뷰 마이그레이션

- [ ] 주간 뷰 상단에 현재 연도와 월 표시
- [ ] 이번 주 월요일~일요일 날짜 목록 표시
- [ ] 날짜를 클릭하면 해당 날짜의 Todo만 표시
- [ ] 이전 주차 / 다음 주차 이동 버튼
- [ ] 각 날짜 아래에 해당 날짜의 Todo 개수 표시
- [ ] 오늘 날짜 시각적 구분 스타일 적용
- [ ] Todo 생성 시 현재 선택된 날짜 자동 저장
- [ ] 선택된 날짜 및 주간 뷰 상태는 `useState`로 관리

**관련 컴포넌트:** `App.jsx`, `WeekNav.jsx`

---

### 4. 로컬스토리지 연동 마이그레이션

- [ ] Todo 변경사항 항상 로컬스토리지에 저장
- [ ] 새로고침 후에도 기존 데이터 유지
- [ ] 데이터는 JSON 형태로 저장 및 불러오기
- [ ] `useEffect`를 활용해 todos 변경 시 자동 저장

**관련 컴포넌트:** `App.jsx`
