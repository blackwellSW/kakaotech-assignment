import { Suspense } from 'react'
import { getTodos } from '../actions'
import TodoList from './TodoList'
import SearchBar from './SearchBar'
import Link from 'next/link'

const tabs = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' },
]

function buildHref(filterKey: string, search?: string) {
  const params = new URLSearchParams()
  if (filterKey !== 'all') params.set('filter', filterKey)
  if (search) params.set('search', search)
  const qs = params.toString()
  return qs ? `/todos?${qs}` : '/todos'
}

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; search?: string }>
}) {
  const { filter, search } = await searchParams
  const current = filter ?? 'all'
  const todos = await getTodos({ filter, search })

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
        <Suspense>
          <SearchBar />
        </Suspense>
        <div className="flex gap-2 mb-2">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={buildHref(tab.key, search)}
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
