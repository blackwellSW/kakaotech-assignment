import { Suspense } from 'react'
import { getTodos, getWeekCounts } from '../actions'
import { today, getWeekStart, addDays } from '../lib/dateUtils'
import TodoList from './TodoList'
import SearchBar from './SearchBar'
import WeekNav from './WeekNav'
import Link from 'next/link'

const tabs = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' },
]

function buildFilterHref(filterKey: string, date: string, search?: string): string {
  const params = new URLSearchParams()
  params.set('date', date)
  if (filterKey !== 'all') params.set('filter', filterKey)
  if (search) params.set('search', search)
  return `/todos?${params.toString()}`
}

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; search?: string; date?: string }>
}) {
  const { filter, search, date: dateParam } = await searchParams
  const selectedDate = dateParam ?? today()
  const weekStart = getWeekStart(selectedDate)
  const weekEnd = addDays(weekStart, 6)
  const current = filter ?? 'all'

  const [todos, counts] = await Promise.all([
    getTodos({ date: selectedDate, filter, search }),
    getWeekCounts(weekStart, weekEnd),
  ])

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">Daily Archive</h1>
        <WeekNav
          weekStart={weekStart}
          selectedDate={selectedDate}
          counts={counts}
          filter={filter}
          search={search}
        />
        <Link
          href="/todos/new"
          className="block w-full text-center px-5 py-3 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity mb-4"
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
              href={buildFilterHref(tab.key, selectedDate, search)}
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
