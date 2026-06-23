'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { updateTodo } from '../../actions'

type Todo = {
  id: number
  text: string
  is_completed: boolean
  date: string
}

export default function EditTodoPage({ params }: { params: Promise<{ todoId: string }> }) {
  const { todoId } = use(params)
  const [text, setText] = useState('')
  const [date, setDate] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('/api/todos')
      .then((r) => r.json())
      .then((todos: Todo[]) => {
        const todo = todos.find((t) => t.id === Number(todoId))
        if (todo) {
          setText(todo.text)
          setDate(todo.date)
        }
      })
  }, [todoId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim() || !date) return
    await updateTodo(Number(todoId), { text, date })
    router.push('/todos')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">할 일 수정</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="할 일을 입력하세요"
            className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base outline-none focus:border-[#672be0] transition-colors"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base outline-none focus:border-[#672be0] transition-colors"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => router.push('/todos')}
              className="flex-1 px-5 py-3 bg-gray-100 text-gray-600 font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 px-5 py-3 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity cursor-pointer"
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
