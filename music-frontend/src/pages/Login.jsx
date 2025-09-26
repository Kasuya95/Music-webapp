import React, {useState} from 'react'
import { api, setAuthToken } from '../api'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  const login = async (e) =>{
    e.preventDefault()
    try{
      const res = await api.post('/login',{email,password})
      const token = res.data.token
      setAuthToken(token)
      localStorage.setItem('token', token)
      alert('Logged in')
      window.location = '/'
    }catch(e){
      alert('Login failed')
    }
  }

  return (
    <div className="page login">
      <h2>Login</h2>
      <form onSubmit={login}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button>Login</button>
      </form>
    </div>
  )
}
