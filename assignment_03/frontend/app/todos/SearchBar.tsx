'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(searchParams.get('search') ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams(searchParams.toString())
    if (value.trim()) params.set('search', value.trim())
    else params.delete('search')
    router.push(`/todos?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="검색어를 입력하세요"
        className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg text-sm outline-none focus:border-[#672be0] transition-colors"
      />
      <button
        type="submit"
        className="px-5 py-2.5 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity cursor-pointer"
      >
        검색
      </button>
    </form>
  )
}