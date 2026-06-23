import { getTodos } from '../actions'
import TodoList from './TodoList'
import Link from 'next/link'

export default async function TodosPage() {
  const todos = await getTodos()

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">Daily Archive</h1>
        <Link
          href="/todos/new"
          className="block w-full text-center px-5 py-3 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity mb-6"
        >
          + 새 할 일 추가
        </Link>
        <TodoList todos={todos} />
      </div>
    </div>
  )
}
