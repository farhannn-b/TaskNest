const API = 'http://127.0.0.1:8000/api'

export async function api(path, options = {}) {
  const token = localStorage.getItem('tasknest_token')
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token) headers.Authorization = `Token ${token}`
  let response
  try {
    response = await fetch(`${API}${path}`, { ...options, headers })
  } catch {
    throw new Error('Cannot reach the backend. Check that Django is running in the other terminal.')
  }
  const data = response.status === 204 ? null : await response.json().catch(() => ({}))
  if (!response.ok) {
    const detail = data?.detail || Object.values(data || {}).flat().join(' ') || 'Something went wrong.'
    throw new Error(typeof detail === 'string' ? detail : 'Please check the information you entered.')
  }
  return data
}
