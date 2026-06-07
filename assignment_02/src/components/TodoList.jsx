import TodoItem from './TodoItem'

function TodoList({ todoList, onDelete, onToggle, onEdit }) {
  if (todoList.length === 0) {
    return (
      <p className="text-center text-gray-300 text-base mt-8">
        할 일이 없어요.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2.5 mt-4">
      {todoList.map(todo => (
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
