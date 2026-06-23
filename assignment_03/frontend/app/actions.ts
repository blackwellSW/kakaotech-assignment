const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

export async function getTodos(params?: { date?: string; filter?: string; search?: string }) {
  const qs = new URLSearchParams()
  if (params?.date) qs.set('date', params.date)
  if (params?.filter) qs.set('filter', params.filter)
  if (params?.search) qs.set('search', params.search)
  const query = qs.toString()
  const res = await fetch(`${API_URL}/todos${query ? `?${query}` : ''}`, { cache: 'no-store' })
  return res.json()
}

export async function getWeekCounts(start: string, end: string): Promise<Record<string, number>> {
  const qs = new URLSearchParams({ start, end })
  const res = await fetch(`${API_URL}/todos/counts?${qs}`, { cache: 'no-store' })
  return res.json()
}

export async function createTodo(text: string, date: string) {
  await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, date }),
  })
}

export async function updateTodo(id: number, data: { text?: string; is_completed?: boolean; date?: string }) {
  await fetch(`${API_URL}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export async function deleteTodo(id: number) {
  await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' })
}
