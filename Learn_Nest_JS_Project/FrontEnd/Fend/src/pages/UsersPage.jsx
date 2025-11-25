import React, { useEffect, useState } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from '../api/users'
import UserForm from '../components/UserForm'
import UserCard from '../components/UserCard'
import { motion } from 'framer-motion'

export default function UsersPage(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState('')

  async function load(){
    setLoading(true)
    try{
      const data = await getUsers()
      setUsers(data)
    }catch(e){
      console.error(e)
      setMessage('Could not load users')
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ load() }, [])

  async function handleSubmit(form){
    try{
      if(selected){
        await updateUser(selected.id, form)
        setMessage('User updated')
        setSelected(null)
      }else{
        await createUser(form)
        setMessage('User created')
      }
      load()
      setTimeout(()=>setMessage(''), 2500)
    }catch(e){
      console.error(e)
      setMessage('Action failed')
    }
  }

  async function handleDelete(id){
    if(!confirm('Delete this user?')) return
    await deleteUser(id)
    setMessage('User deleted')
    load()
    setTimeout(()=>setMessage(''), 2000)
  }

  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-semibold mb-2">Create / Edit</h2>
          <UserForm onSubmit={handleSubmit} selectedUser={selected} onCancel={()=>setSelected(null)} />
          {message && <div className="mt-3 text-sm text-green-300">{message}</div>}
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Users</h2>
            <div className="text-sm text-white/60">{loading ? 'Loading...' : `${users.length} users`}</div>
          </div>

          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="grid gap-3">
            {users.map(u => (
              <UserCard key={u.id} user={u} onEdit={setSelected} onDelete={handleDelete} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}