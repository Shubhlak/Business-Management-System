import { useState, useEffect } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from '../api/users'
import UserForm from '../components/UserForm'
import UserCard from '../components/UserCard'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUsers = async () => {
    try {
      const data = await getUsers()
      setUsers(data)
    } catch (err) {
      alert('Failed to load users. Is backend running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleSubmit = async (form) => {
    try {
      if (selected) {
        await updateUser(selected.id, form)
      } else {
        await createUser(form)
      }
      setSelected(null)
      loadUsers()
    } catch (err) {
      alert('Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    await deleteUser(id)
    loadUsers()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 py-12">
      <div className="container grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <UserForm selectedUser={selected} onSubmit={handleSubmit} onCancel={() => setSelected(null)} />
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold text-white mb-8">All Users ({users.length})</h2>
          {loading ? (
            <p className="text-white">Loading...</p>
          ) : (
            <div className="grid gap-6">
              {users.map(user => (
                <UserCard key={user.id} user={user} onEdit={setSelected} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}