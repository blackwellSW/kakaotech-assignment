const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function WeekNav({ currentWeekStart, selectedDate, todoList, onPrevWeek, onNextWeek, onSelectDate, onToday }) {
  const today = formatDate(new Date())
  const [year, month] = currentWeekStart.split('-')

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(currentWeekStart + 'T00:00:00')
    d.setDate(d.getDate() + i)
    const dateStr = formatDate(d)
    const count = todoList.filter((t) => t.date === dateStr).length
    return { dateStr, dayNumber: d.getDate(), count }
  })

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-base font-bold text-gray-700">
          {year}년 {month}월
        </p>
        <button
          onClick={onToday}
          className="px-3 py-1 text-sm font-semibold text-[#672be0] border border-[#672be0] rounded-lg hover:bg-[#ede8fb] cursor-pointer transition-colors"
        >
          Today
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={onPrevWeek}
          className="text-[#672be0] px-2 py-1 rounded-lg hover:bg-[#ede8fb] cursor-pointer transition-colors"
        >
          ←
        </button>

        <div className="flex flex-1 gap-1">
          {days.map(({ dateStr, dayNumber, count }, i) => {
            const isSelected = dateStr === selectedDate
            const isToday = dateStr === today

            return (
              <div
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl cursor-pointer border-2 transition-all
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
              </div>
            )
          })}
        </div>

        <button
          onClick={onNextWeek}
          className="text-[#672be0] px-2 py-1 rounded-lg hover:bg-[#ede8fb] cursor-pointer transition-colors"
        >
          →
        </button>
      </div>
    </div>
  )
}

export default WeekNav
