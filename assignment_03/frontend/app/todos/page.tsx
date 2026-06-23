import { getTodos } from '../actions'
import TodoList from './TodoList'
import Link from 'next/link'

const tabs = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' },
]

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const { filter } = await searchParams
  const current = filter ?? 'all'
  const todos = await getTodos({ filter })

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
        <div className="flex gap-2 mb-2">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={tab.key === 'all' ? '/todos' : `/todos?filter=${tab.key}`}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                current === tab.key
                  ? 'bg-[#672be0] text-white'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
        <TodoList todos={todos} />
      </div>
    </div>
  )
}