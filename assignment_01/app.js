// 상태 
// 각 todo 객체: { id, text, isCompleted }
let todoList = [];
let currentFilter = 'all'; // 'all' | 'active' | 'completed'

// 오늘 날짜를 'YYYY-MM-DD' 형식으로 반환
function formatDate(date) {
  const year  = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
  const day   = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

let selectedDate = formatDate(new Date()); // 초기값은 오늘

// 날짜(Date 또는 'YYYY-MM-DD' 문자열)가 속한 주의 월요일을 반환
function getWeekStart(dateOrString) {
  // 문자열이면 로컬 시간 기준으로 파싱
  const d = typeof dateOrString === 'string'
    ? new Date(dateOrString + 'T00:00:00')
    : new Date(dateOrString);
  const day = d.getDay(); 
  const diff = day === 0 ? -6 : 1 - day; 
  d.setDate(d.getDate() + diff);
  return formatDate(d);
}

let currentWeekStart = getWeekStart(new Date()); // 이번 주 월요일

// DOM 참조 
const todoInput     = document.getElementById('todo-input');
const addButton     = document.getElementById('add-button');
const todoListEl    = document.getElementById('todo-list');
const errorMessage  = document.getElementById('error-message');
const weekDaysEl      = document.getElementById('week-days');
const prevWeekButton  = document.getElementById('prev-week-button');
const nextWeekButton  = document.getElementById('next-week-button');
const weekLabelEl = document.getElementById('week-label');

const STORAGE_KEY = 'todo-list'; // 로컬스토리지에서 사용할 키 이름

// todoList 배열 전체를 JSON 문자열로 변환해 로컬스토리지에 저장
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
}

// 로컬스토리지에서 JSON 문자열을 읽어 배열로 복원
function loadFromLocalStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  // 저장된 값이 없으면 빈 배열, 있으면 파싱해서 반환
  return saved ? JSON.parse(saved) : [];
}

// 고유 ID 생성
function generateId() {
  return Date.now().toString();
}

// 에러 메시지 표시/숨김
function showError() {
  errorMessage.classList.remove('hidden');
}

function hideError() {
  errorMessage.classList.add('hidden');
}

//  Todo 추가
function addTodo() {
  const text = todoInput.value.trim();

  // 빈 입력 검사
  if (!text) {
    showError();
    return;
  }

  hideError();

  const newTodo = {
    id: generateId(),
    text: text,
    isCompleted: false,
    date: selectedDate,
  };

  todoList.push(newTodo);
  saveToLocalStorage();
  todoInput.value = '';
  renderTodoList();
}

// Todo 삭제
function deleteTodo(id) {
  // 해당 id를 제외한 나머지만 남김
  todoList = todoList.filter((todo) => todo.id !== id);
  saveToLocalStorage();
  renderTodoList();
}

// Todo 완료 토글
function toggleComplete(id) {
  todoList = todoList.map((todo) =>
    todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
  );
  saveToLocalStorage();
  renderTodoList();
}

// Todo 수정 모드 
function enterEditMode(id) {
  const todo = todoList.find((t) => t.id === id);
  if (!todo) return;

  const todoItemEl = document.querySelector(`[data-id="${id}"]`);

  // 기존 텍스트 span을 input으로 교체
  const textEl = todoItemEl.querySelector('.todo-text');
  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'todo-edit-input';
  editInput.value = todo.text;
  todoItemEl.replaceChild(editInput, textEl);

  // 수정 버튼 → 저장 버튼으로 교체
  const editBtn = todoItemEl.querySelector('.btn-edit');
  editBtn.textContent = '저장';
  editBtn.className = 'btn btn-save';
  editBtn.onclick = () => saveEdit(id, editInput.value);

  // 엔터키 저장
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveEdit(id, editInput.value);
  });

  // 다시 입력하면 인라인 에러 제거
  editInput.addEventListener('input', () => {
    const errorEl = todoItemEl.querySelector('.edit-error-message');
    if (errorEl) errorEl.remove();
  });

  editInput.focus();
}

// Todo 수정 저장
function saveEdit(id, newText) {
  const trimmed = newText.trim();
  const todoItemEl = document.querySelector(`[data-id="${id}"]`);

  if (!trimmed) {
    if (!todoItemEl.querySelector('.edit-error-message')) {
      const errorEl = document.createElement('p');
      errorEl.className = 'edit-error-message';
      errorEl.textContent = '할 일을 입력해주세요.';
      todoItemEl.appendChild(errorEl);
    }
    return;
  }

  todoList = todoList.map((todo) =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
  saveToLocalStorage();
  renderTodoList();
}

function renderWeekView() {
  weekDaysEl.innerHTML = '';
  // currentWeekStart(월요일)를 기준으로 년/월 표시
  const [year, month] = currentWeekStart.split('-');
  weekLabelEl.textContent = `${year}년 ${month}월`;
  const today = formatDate(new Date());
  const DAY_LABELS = ['월', '화', '수', '목', '금', '토', '일'];

  for (let i = 0; i < 7; i++) {
    const d = new Date(currentWeekStart + 'T00:00:00');
    d.setDate(d.getDate() + i);
    const dateStr = formatDate(d);
    
    // 해당 날짜의 Todo 개수 계산
    const count = todoList.filter((t) => t.date === dateStr).length;

    const cell = document.createElement('div');
    cell.className = 'day-cell';
    if (dateStr === today)         cell.classList.add('today');
    if (dateStr === selectedDate)  cell.classList.add('selected');

    cell.innerHTML = `
      <span class="day-label">${DAY_LABELS[i]}</span>
      <span class="day-number">${d.getDate()}</span>
      <span class="day-count">${count > 0 ? count : ''}</span>
    `;

    // 날짜 셀 클릭 → 선택 날짜 변경
    cell.addEventListener('click', () => {
      selectedDate = dateStr;
      renderWeekView();
      renderTodoList();
    });

    weekDaysEl.appendChild(cell);
  }
}

// 목록 렌더링
function renderTodoList() {
  renderWeekView();
  todoListEl.innerHTML = '';
  
  const filteredList = todoList.filter((todo) => {
    if (todo.date !== selectedDate) return false;
    if (currentFilter === 'active') return !todo.isCompleted;
    if (currentFilter === 'completed') return todo.isCompleted;
    return true; // 'all'이면 전부 표시
  });

  if (filteredList.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-message';
      empty.textContent = '할 일이 없어요.';
      todoListEl.appendChild(empty);
      return;
    }

  filteredList.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;

    // 텍스트 span
    const textSpan = document.createElement('span');
    textSpan.className = `todo-text${todo.isCompleted ? ' completed' : ''}`;
    textSpan.textContent = todo.text;

    // 완료 버튼
    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn btn-complete';
    completeBtn.textContent = todo.isCompleted ? '취소' : '완료';
    completeBtn.onclick = () => toggleComplete(todo.id);

    // 수정 버튼
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-edit';
    editBtn.textContent = '수정';
    editBtn.onclick = () => enterEditMode(todo.id);

    // 삭제 버튼
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.textContent = '삭제';
    deleteBtn.onclick = () => deleteTodo(todo.id);

    li.append(textSpan, completeBtn, editBtn, deleteBtn);
    todoListEl.appendChild(li);
  });
}

// 이벤트 등록
// 추가 버튼 클릭
addButton.addEventListener('click', addTodo);

// 입력창에서 엔터키 입력
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

// 입력 시작하면 에러 메시지 숨김
todoInput.addEventListener('input', () => {
  if (todoInput.value.trim()) hideError();
});

// 필터 탭 클릭
document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    // 클릭한 탭의 data-filter 값으로 현재 필터 변경
    currentFilter = tab.dataset.filter;

    // 모든 탭에서 active 제거 후 클릭한 탭에만 추가
    document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    renderTodoList();
  });
});

// 이전 주로 이동
prevWeekButton.addEventListener('click', () => {
  const d = new Date(currentWeekStart + 'T00:00:00');
  d.setDate(d.getDate() - 7);
  currentWeekStart = formatDate(d);
  renderWeekView();
});

// 다음 주로 이동
nextWeekButton.addEventListener('click', () => {
  const d = new Date(currentWeekStart + 'T00:00:00');
  d.setDate(d.getDate() + 7);
  currentWeekStart = formatDate(d);
  renderWeekView();
});

// 초기 렌더링
todoList = loadFromLocalStorage();
renderTodoList();