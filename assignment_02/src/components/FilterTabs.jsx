function FilterTabs({ currentFilter, onFilterChange }) {
  const tabs = [
    { label: '전체', value: 'all' },
    { label: '진행 중', value: 'active' },
    { label: '완료', value: 'completed' },
  ]

  return (
    <div className="flex gap-1.5 mt-5">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onFilterChange(tab.value)}
          className={`px-4 py-2 rounded-full border-2 text-sm font-semibold cursor-pointer transition-all
            ${currentFilter === tab.value
              ? 'bg-[#672be0] border-[#672be0] text-white'
              : 'bg-white border-gray-200 text-gray-400'
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
