import TodoItem from './TodoItem'

function TodoList({ todoList, currentFilter, selectedDate, onDelete, onToggle, onEdit }) {
  const filteredList = todoList.filter((todo) => {
    if (todo.date !== selectedDate) return false
    if (currentFilter === 'active') return !todo.isCompleted
    if (currentFilter === 'completed') return todo.isCompleted
    return true
  })

  if (filteredList.length === 0) {
    return (
      <p className="text-center text-gray-300 text-base mt-8">
        할 일이 없어요.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2.5 mt-4">
      {filteredList.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default TodoList
