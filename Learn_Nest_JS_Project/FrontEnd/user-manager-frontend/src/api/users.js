const API = 'http://localhost:3000/users'

export async function getUsers() {
  const res = await fetch(API)
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

export async function getUser(id) {
  const res = await fetch(`${API}/${id}`)
  if (!res.ok) throw new Error('User not found')
  return res.json()
}

export async function createUser(data) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Failed to create')
  return res.json()
}

export async function updateUser(id, data) {
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Failed to update')
  return res.json()
}

export async function deleteUser(id) {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete')
  return true
}