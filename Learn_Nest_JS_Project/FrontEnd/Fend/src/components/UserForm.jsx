import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function UserForm({ onSubmit, selectedUser, onCancel }){
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  useEffect(()=>{
    if(selectedUser){
      setForm({ email: selectedUser.email || '', password: selectedUser.password || '' })
    }
  },[selectedUser])

  function handleChange(e){
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate(){
    if(!form.email) return 'Email required'
    if(!form.password || form.password.length < 6) return 'Password must be 6+ chars'
    return ''
  }

  async function submit(e){
    e.preventDefault()
    const v = validate()
    if(v){ setError(v); return }
    setError('')
    await onSubmit(form)
    setForm({ email: '', password: '' })
  }

  return (
    <motion.form onSubmit={submit} initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} className="card-glass p-6">
      <div className="grid md:grid-cols-2 gap-4">
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="input" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="input" />
      </div>

      {error && <div className="text-red-400 mt-3">{error}</div>}

      <div className="mt-4 flex gap-3">
        <button type="submit" className="btn-primary">
          {selectedUser ? 'Update' : 'Create'}
        </button>

        {selectedUser && (
          <button type="button" onClick={onCancel} className="bg-white/6 text-white px-4 py-2 rounded-lg">
            Cancel
          </button>
        )}
      </div>
    </motion.form>
  )
}