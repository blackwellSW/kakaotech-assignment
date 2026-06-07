import { useState } from 'react'

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [showEditError, setShowEditError] = useState(false)

  function handleSave() {
    const trimmed = editText.trim()
    if (!trimmed) {
      setShowEditError(true)
      return
    }
    onEdit(todo.id, trimmed)
    setIsEditing(false)
    setShowEditError(false)
  }

  return (
    <li className="flex flex-wrap items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-3.5">
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => {
            setEditText(e.target.value)
            if (e.target.value.trim()) setShowEditError(false)
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus
          className="flex-1 px-2.5 py-1.5 border-2 border-[#672be0] rounded-md text-base outline-none"
        />
      ) : (
        <span className={`flex-1 text-base break-all ${todo.isCompleted ? 'line-through text-gray-400' : ''}`}>
          {todo.text}
        </span>
      )}

      <button
        onClick={() => onToggle(todo.id)}
        className="px-4 py-2 bg-[#ede8fb] text-[#672be0] font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
      >
        {todo.isCompleted ? '취소' : '완료'}
      </button>

      {isEditing ? (
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-[#672be0] text-white font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
        >
          저장
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-2 bg-gray-100 text-gray-600 font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
        >
          수정
        </button>
      )}

      <button
        onClick={() => onDelete(todo.id)}
        className="px-4 py-2 bg-red-50 text-red-600 font-semibold text-sm rounded-lg hover:opacity-85 cursor-pointer"
      >
        삭제
      </button>

      {showEditError && (
        <p className="w-full text-red-600 text-xs pt-0.5 pl-2">할 일을 입력해주세요.</p>
      )}
    </li>
  )
}

export default TodoItem
