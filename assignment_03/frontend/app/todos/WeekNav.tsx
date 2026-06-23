import Link from 'next/link'
import { addDays, today } from '../lib/dateUtils'

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

type WeekNavProps = {
  weekStart: string
  selectedDate: string
  counts: Record<string, number>
  filter?: string
  search?: string
}

function buildDateHref(date: string, filter?: string, search?: string): string {
  const params = new URLSearchParams()
  params.set('date', date)
  if (filter) params.set('filter', filter)
  if (search) params.set('search', search)
  return `/todos?${params.toString()}`
}

function buildTodayHref(filter?: string, search?: string): string {
  const params = new URLSearchParams()
  if (filter) params.set('filter', filter)
  if (search) params.set('search', search)
  const qs = params.toString()
  return qs ? `/todos?${qs}` : '/todos'
}

export default function WeekNav({ weekStart, selectedDate, counts, filter, search }: WeekNavProps) {
  const todayStr = today()
  const [year, month] = weekStart.split('-')

  const days = Array.from({ length: 7 }, (_, i) => {
    const dateStr = addDays(weekStart, i)
    return {
      dateStr,
      dayNumber: new Date(dateStr + 'T00:00:00').getDate(),
      count: counts[dateStr] ?? 0,
    }
  })

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-base font-bold text-gray-700">{year}년 {month}월</p>
        <Link
          href={buildTodayHref(filter, search)}
          className="px-3 py-1 text-sm font-semibold text-[#672be0] border border-[#672be0] rounded-lg hover:bg-[#ede8fb] transition-colors"
        >
          Today
        </Link>
      </div>
      <div className="flex items-center gap-1">
        <Link
          href={buildDateHref(addDays(selectedDate, -7), filter, search)}
          className="text-[#672be0] px-2 py-1 rounded-lg hover:bg-[#ede8fb] transition-colors"
        >
          ←
        </Link>
        <div className="flex flex-1 gap-1">
          {days.map(({ dateStr, dayNumber, count }, i) => {
            const isSelected = dateStr === selectedDate
            const isToday = dateStr === todayStr
            return (
              <Link
                key={dateStr}
                href={buildDateHref(dateStr, filter, search)}
                className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl border-2 transition-all
                  ${isSelected
                    ? 'bg-[#672be0] border-[#672be0]'
                    : isToday
                    ? 'border-[#672be0]'
                    : 'border-transparent hover:bg-[#f0ebfd]'
                  }`}
              >
                <span className={`text-xs ${
                  isSelected ? 'text-white' :
                  i === 0 ? 'text-red-500' :
                  i === 6 ? 'text-blue-500' :
                  'text-gray-400'
                }`}>
                  {DAY_LABELS[i]}
                </span>
                <span className={`text-sm font-semibold ${
                  isSelected ? 'text-white' :
                  isToday ? 'text-[#672be0]' :
                  i === 0 ? 'text-red-500' :
                  i === 6 ? 'text-blue-500' :
                  'text-gray-700'
                }`}>
                  {dayNumber}
                </span>
                <span className={`text-xs font-bold h-[14px] ${isSelected ? 'text-white' : 'text-[#672be0]'}`}>
                  {count > 0 ? count : ''}
                </span>
              </Link>
            )
          })}
        </div>
        <Link
          href={buildDateHref(addDays(selectedDate, 7), filter, search)}
          className="text-[#672be0] px-2 py-1 rounded-lg hover:bg-[#ede8fb] transition-colors"
        >
          →
        </Link>
      </div>
    </div>
  )
}
