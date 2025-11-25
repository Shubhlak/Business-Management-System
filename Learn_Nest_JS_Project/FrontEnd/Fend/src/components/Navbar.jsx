import React from 'react'

export default function Navbar(){
  return (
    <header className="bg-transparent py-6">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8H9L12 2Z" fill="white" opacity="0.9"/>
              <path d="M12 22L9 16H15L12 22Z" fill="white" opacity="0.9"/>
            </svg>
          </div>
          <div>
            <div className="text-xl font-semibold">User Manager</div>
            <div className="text-sm text-white/60">React + Vite + NestJS</div>
          </div>
        </div>
        <nav className="text-sm text-white/70">
          <a className="mr-4 hover:underline" href="#">Docs</a>
          <a className="hover:underline" href="#">About</a>
        </nav>
      </div>
    </header>
  )
}