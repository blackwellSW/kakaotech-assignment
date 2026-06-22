export default async function TodosPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16 px-4">
      <div className="w-full max-w-[540px]">
        <h1 className="text-4xl font-bold text-[#672be0] mb-6">Daily Archive</h1>
        <a
          href="/todos/new"
          className="block w-full text-center px-5 py-3 bg-[#672be0] text-white font-semibold rounded-lg text-sm hover:opacity-85 transition-opacity mb-6"
        >
          + 새 할 일 추가
        </a>
        <p className="text-center text-gray-300 text-base mt-8">할 일이 없어요.</p>
      </div>
    </div>
  )
}
