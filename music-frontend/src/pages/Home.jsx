import React, {useEffect, useState} from 'react'
import { api } from '../api'

export default function Home(){
  const [songs,setSongs] = useState([])

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if(token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    api.get('/songs').then(r=> setSongs(r.data.data || r.data))
  },[])

  const play = (song) =>{
    const player = document.getElementById('global-player')
    // สำหรับ demo: ใช้ storage public URL
    player.src = `http://localhost:8000/storage/${song.file_path}`
    player.play()
  }

  return (
    <div className="page home">
      <h1>Browse</h1>
      <div className="songs">
        {songs.map(s=> (
          <div key={s.id} className="song">
            <div className="meta">
              <div className="title">{s.title}</div>
              <div className="artist">{s.artist?.name}</div>
            </div>
            <div className="controls">
              <button onClick={()=>play(s)}>Play</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
