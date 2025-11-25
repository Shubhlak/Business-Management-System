import React from 'react'
import UsersPage from './pages/UsersPage'
import Navbar from './components/Navbar'

export default function App(){
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container">
        <UsersPage />
      </main>
    </div>
  )
}