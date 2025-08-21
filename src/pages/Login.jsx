import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    const saved = JSON.parse(localStorage.getItem('users') || '[]')
    const ok = saved.find(u => u.email === email && u.password === password)
    if(ok){
      localStorage.setItem('currentUser', JSON.stringify(ok))
      alert('Logged in!')
      nav('/')
    }else{
      alert('Invalid credentials')
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{display:'grid', gap:12, maxWidth:360}}>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}