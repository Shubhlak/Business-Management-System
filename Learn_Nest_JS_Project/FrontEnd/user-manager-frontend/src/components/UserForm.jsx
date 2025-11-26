import { useState, useEffect } from 'react'

export default function UserForm({ selectedUser, onSubmit, onCancel }) {
  const [form, setForm] = useState({ email: '', password: '' })

  useEffect(() => {
    if (selectedUser) {
      setForm({ email: selectedUser.email, password: '' })
    } else {
      setForm({ email: '', password: '' })
    }
  }, [selectedUser])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="card-glass p-8 space-y-6">
      <h2 className="text-2xl font-bold text-white">
        {selectedUser ? 'Edit User' : 'Create New User'}
      </h2>
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="input"
        required
      />
      <input
        type="password"
        placeholder="Password (6+ chars)"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="input"
        minLength={6}
        required={!selectedUser}
      />
      <div className="flex gap-4">
        <button type="submit" className="btn-primary">
          {selectedUser ? 'Update' : 'Create'} User
        </button>
        {selectedUser && (
          <button type="button" onClick={onCancel} className="bg-gray-600 text-white px-6 py-3 rounded-xl">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}