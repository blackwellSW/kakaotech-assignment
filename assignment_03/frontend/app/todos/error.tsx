'use client'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="text-center mt-8">
      <p className="text-red-500 mb-4">오류가 발생했습니다.</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-gray-100 rounded-lg text-sm cursor-pointer"
      >
        다시 시도
      </button>
    </div>
  )
}
