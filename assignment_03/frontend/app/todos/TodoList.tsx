'use client'

import { useRouter } from 'next/navigation'
import { deleteTodo, updateTodo } from '../actions'
import Link from 'next/link'

type Todo = {
  id: number
  text: string
  is_completed: boolean
  date: string
}

export default function TodoList({ todos }: { todos: Todo[] }) {
  const router = useRouter()

  if (todos.length === 0) {
    return <p className="text-center text-gray-300 text-base mt-8">할 일이 없어요.</p>
  }

  async function handleDelete(id: number) {
    await deleteTodo(id)
    router.refresh()
  }

  async function handleToggle(todo: Todo) {
    await updateTodo(todo.id, { is_completed: !todo.is_completed })
    router.refresh()
  }

  return (
    <ul className="flex flex-col gap-2.5 mt-4">
      {todos.map((todo) => (
        <li key={todo.id} className="flex flex-wrap items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-3.5">
          <span className={`flex-1 text-base break-all ${todo.is_completed ? 'line-through text-gray-400' : ''}`}>
            {todo.text}
          </span>
          <span className="text-xs text-gray-400">{todo.date}</span>
          <button
            onClick={() => handleToggle(todo)}
            className="px-4 py-2 bg-[#ede8fb] text-[#672be0] font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
          >
            {todo.is_completed ? '취소' : '완료'}
          </button>
          <Link
            href={`/todos/${todo.id}`}
            className="px-4 py-2 bg-gray-100 text-gray-600 font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
          >
            수정
          </Link>
          <button
            onClick={() => handleDelete(todo.id)}
            className="px-4 py-2 bg-red-50 text-red-600 font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
          >
            삭제
          </button>
        </li>
      ))}
    </ul>
  )
}
