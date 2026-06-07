import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterTabs from './components/FilterTabs'
import WeekNav from './components/WeekNav'

function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getWeekStart(date) {
  const d = new Date(date)
  const day = d.getDay()
  d.setDate(d.getDate() - day) 
  return formatDate(d)
}


function App() {
  const [todoList, setTodoList] = useState(() => {
    const saved = localStorage.getItem('todo-list')
    return saved ? JSON.parse(saved) : []
  })
  const [currentFilter, setCurrentFilter] = useState('all') // 'all' | 'active' | 'completed'
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()))
  const [currentWeekStart, setCurrentWeekStart] = useState(getWeekStart(new Date()))

  useEffect(() => {
    localStorage.setItem('todo-list', JSON.stringify(todoList))
  }, [todoList])

  function generateId() {
    return Date.now().toString()
  }

  function addTodo(text) {
    const newTodo = { id: generateId(), text, isCompleted: false, date: selectedDate }
    setTodoList([...todoList, newTodo])
  }

  function deleteTodo(id) {
    setTodoList(todoList.filter(todo => todo.id !== id))
  }

  function toggleComplete(id) {
    setTodoList(
      todoList.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    )
  }

  function saveEdit(id, newText) {
    setTodoList(
      todoList.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    )
  }

  function handlePrevWeek() {
    const d = new Date(currentWeekStart + 'T00:00:00')
    d.setDate(d.getDate() - 7)
    setCurrentWeekStart(formatDate(d))
  }

  function handleNextWeek() {
    const d = new Date(currentWeekStart + 'T00:00:00')
    d.setDate(d.getDate() + 7)
    setCurrentWeekStart(formatDate(d))
  }

  function handleToday() {
    const today = formatDate(new Date())
    setSelectedDate(today)
    setCurrentWeekStart(getWeekStart(new Date()))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">Daily Archive</h1>
        <WeekNav
          currentWeekStart={currentWeekStart}
          selectedDate={selectedDate}
          todoList={todoList}
          onPrevWeek={handlePrevWeek}
          onNextWeek={handleNextWeek}
          onSelectDate={setSelectedDate}
          onToday={handleToday}
        />
        <TodoInput onAdd={addTodo} />
        <FilterTabs currentFilter={currentFilter} onFilterChange={setCurrentFilter} />
        <TodoList
          todoList={todoList}
          currentFilter={currentFilter}
          selectedDate={selectedDate}
          onDelete={deleteTodo}
          onToggle={toggleComplete}
          onEdit={saveEdit}
        />
      </div>
    </div>
  )
}

export default App
