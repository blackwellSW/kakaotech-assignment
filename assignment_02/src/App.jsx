import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterTabs from './components/FilterTabs'

function App() {
  const [todoList, setTodoList] = useState([])
  const [currentFilter, setCurrentFilter] = useState('all') // 'all' | 'active' | 'completed'

  function generateId() {
    return Date.now().toString()
  }

  function addTodo(text) {
    const newTodo = { id: generateId(), text, isCompleted: false }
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

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">Daily Archive</h1>
        <TodoInput onAdd={addTodo} />
        <FilterTabs currentFilter={currentFilter} onFilterChange={setCurrentFilter} />
        <TodoList
          todoList={todoList}
          currentFilter={currentFilter}
          onDelete={deleteTodo}
          onToggle={toggleComplete}
          onEdit={saveEdit}
        />
      </div>
    </div>
  )
}

export default App
