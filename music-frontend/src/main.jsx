import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import AddSong from './pages/AddSong' // Import the new page
import Player from './components/Player'
import './styles.css'

function App(){
  return (
    <BrowserRouter>
      <div className="app">
        {/* Simple Navigation */}
        <nav className="p-4 bg-base-200">
          <Link to="/" className="btn btn-ghost normal-case text-xl">Home</Link>
          <Link to="/add-song" className="btn btn-ghost normal-case text-xl">Add Song</Link>
          <Link to="/login" className="btn btn-ghost normal-case text-xl">Login</Link>
        </nav>

        <main className="p-4">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/add-song" element={<AddSong/>} /> {/* Add the new route */}
          </Routes>
        </main>
        
        <Player />
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
