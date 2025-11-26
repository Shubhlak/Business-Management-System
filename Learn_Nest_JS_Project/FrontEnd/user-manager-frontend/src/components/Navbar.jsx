export default function Navbar() {
  return (
    <header className="bg-gradient-to-r from-purple-900 to-pink-900 py-6 shadow-2xl">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">U</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">User Manager</h1>
            <p className="text-white/70 text-sm">NestJS + React + Tailwind</p>
          </div>
        </div>
      </div>
    </header>
  )
}