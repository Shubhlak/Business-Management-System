export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="card-glass p-6 flex items-center justify-between hover:scale-105 transition">
      <div>
        <p className="text-white/60 text-sm">ID: {user.id}</p>
        <h3 className="text-xl font-semibold text-white">{user.email}</h3>
      </div>
      <div className="flex gap-3">
        <button onClick={() => onEdit(user)} className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-medium hover:bg-yellow-600 transition">
          Edit
        </button>
        <button onClick={() => onDelete(user.id)} className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition">
          Delete
        </button>
      </div>
    </div>
  )
}