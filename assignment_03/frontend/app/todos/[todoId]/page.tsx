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
  const [errorField, setErrorField] = useState<'text' | 'date' | ''>('')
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
    if (!text.trim()) {
      setErrorField('text')
      return
    }
    if (!date) {
      setErrorField('date')
      return
    }
    await updateTodo(Number(todoId), { text, date })
    router.push('/todos')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">할 일 수정</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="relative">
            <input
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                if (e.target.value.trim()) setErrorField('')
              }}
              placeholder="할 일을 입력하세요"
              className={`w-full px-4 py-3 border-2 ${errorField === 'text' ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base outline-none focus:border-[#672be0] transition-colors`}
            />
            {errorField === 'text' && (
              <p className="absolute -bottom-4 left-2 text-red-500 text-xs">할 일을 입력해주세요.</p>
            )}
          </div>
          <div className="relative">
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
                if (e.target.value) setErrorField('')
              }}
              className={`w-full px-4 py-3 border-2 ${errorField === 'date' ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base outline-none focus:border-[#672be0] transition-colors`}
            />
            {errorField === 'date' && (
              <p className="absolute -bottom-4 left-2 text-red-500 text-xs">날짜를 선택해주세요.</p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => router.push('/todos')}
              className="flex-1 px-5 py-3 bg-white border-2 border-gray-300 text-gray-600 font-semibold rounded-lg text-sm hover:bg-gray-50 transition-colors cursor-pointer"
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
