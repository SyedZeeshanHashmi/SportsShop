import React, { useState } from 'react'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if(users.find(u=>u.email===email)){
      alert('Email already registered')
      return
    }
    users.push({name, email, password})
    localStorage.setItem('users', JSON.stringify(users))
    alert('Registered! You can login now.')
    window.open('/login', '_blank')
  }

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={{display:'grid', gap:12, maxWidth:360}}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Create Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}