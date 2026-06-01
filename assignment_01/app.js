// ─── 상태 ───────────────────────────────────────────────
// 각 todo 객체: { id, text, isCompleted }
let todoList = [];
let currentFilter = 'all'; // 'all' | 'active' | 'completed'

// ─── DOM 참조 ────────────────────────────────────────────
const todoInput     = document.getElementById('todo-input');
const addButton     = document.getElementById('add-button');
const todoListEl    = document.getElementById('todo-list');
const errorMessage  = document.getElementById('error-message');

// ─── 고유 ID 생성 ─────────────────────────────────────────
function generateId() {
  return Date.now().toString();
}

// ─── 에러 메시지 표시/숨김 ────────────────────────────────
function showError() {
  errorMessage.classList.remove('hidden');
}

function hideError() {
  errorMessage.classList.add('hidden');
}

// ─── Todo 추가 ────────────────────────────────────────────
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
  };

  todoList.push(newTodo);
  todoInput.value = '';
  renderTodoList();
}

// ─── Todo 삭제 ────────────────────────────────────────────
function deleteTodo(id) {
  // 해당 id를 제외한 나머지만 남김
  todoList = todoList.filter((todo) => todo.id !== id);
  renderTodoList();
}

// ─── Todo 완료 토글 ───────────────────────────────────────
function toggleComplete(id) {
  todoList = todoList.map((todo) =>
    todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
  );
  renderTodoList();
}

// ─── Todo 수정 모드 진입 ──────────────────────────────────
// 텍스트 영역을 input 필드로 교체하고 저장 버튼을 노출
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

  // 엔터키로도 저장 가능
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveEdit(id, editInput.value);
  });

  editInput.focus();
}

// ─── Todo 수정 저장 ───────────────────────────────────────
function saveEdit(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return; // 빈 값이면 저장하지 않음

  todoList = todoList.map((todo) =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
  renderTodoList();
}

// ─── 목록 렌더링 ──────────────────────────────────────────
function renderTodoList() {
  todoListEl.innerHTML = '';

  const filteredList = todoList.filter((todo) => {
    if (currentFilter === 'active') return !todo.isCompleted;
    if (currentFilter === 'completed') return todo.isCompleted;
    return true; // 'all'이면 전부 표시
  });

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

// ─── 이벤트 등록 ──────────────────────────────────────────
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