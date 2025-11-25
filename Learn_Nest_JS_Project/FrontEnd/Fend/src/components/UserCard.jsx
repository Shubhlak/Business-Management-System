import React from 'react'
import { motion } from 'framer-motion'

export default function UserCard({ user, onEdit, onDelete }){
  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} whileHover={{scale:1.01}} className="card-glass p-4 flex items-center justify-between">
      <div>
        <div className="text-sm text-white/70">ID: {user.id}</div>
        <div className="text-lg font-medium">{user.email}</div>
      </div>

      <div className="flex gap-2">
        <button onClick={()=>onEdit(user)} className="bg-yellow-400 text-black px-3 py-1 rounded-md">Edit</button>
        <button onClick={()=>onDelete(user.id)} className="bg-red-600 text-white px-3 py-1 rounded-md">Delete</button>
      </div>
    </motion.div>
  )
}