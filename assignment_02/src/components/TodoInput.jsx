import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [inputText, setInputText] = useState('')
  const [showError, setShowError] = useState(false)

  function handleAdd() {
    const text = inputText.trim()
    if (!text) {
      setShowError(true)
      return
    }
    onAdd(text)
    setInputText('')
    setShowError(false)
  }

  return (
    <div className="mb-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value)
            if (e.target.value.trim()) setShowError(false)
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="할 일을 입력하세요"
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg text-base outline-none focus:border-[#672be0] transition-colors"
        />
        <button
          onClick={handleAdd}
          className="px-5 py-3 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity cursor-pointer"
        >
          추가
        </button>
      </div>
      {showError && (
        <p className="text-red-600 text-sm mt-1 pl-2">할 일을 입력해주세요.</p>
      )}
    </div>
  )
}

export default TodoInput
