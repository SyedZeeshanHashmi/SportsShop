import React, { useMemo, useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import ProductCard from './components/ProductCard'
import { products as data } from './data/products'
import Login from './pages/Login'
import Register from './pages/Register'
import Terms from './pages/Terms'
import TOS from './pages/TOS'

export default function App(){
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState('')
  const nav = useNavigate()
  const loc = useLocation()

  function addToCart(prod){
    setCart(prev => {
      const exists = prev.find(p => p.id === prod.id)
      if(exists){
        return prev.map(p => p.id===prod.id? {...p, qty:p.qty+1}: p)
      }
      return [...prev, {...prod, qty:1}]
    })
  }

  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase()
    if(!q) return data
    return data.filter(p => p.name.toLowerCase().includes(q))
  }, [query])

  const count = useMemo(()=> cart.reduce((s,i)=>s+i.qty,0), [cart])

  function logout(){
    localStorage.removeItem('currentUser')
    nav('/')
  }

  const user = useMemo(()=>{
    try{ return JSON.parse(localStorage.getItem('currentUser') || 'null') }
    catch{ return null }
  }, [loc.key]) // recompute on route change

  return (
    <div>
      <header>
        <div className="container">
          <div className="row">
            <div className="brand"><Link to="/">🏏 Sports Shop</Link></div>
            <div className="spacer" />
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products e.g. bat" />
            <button className="secondary" onClick={()=>setQuery(query)}>Search</button>
            <div className="cart">🛒 <strong>{count}</strong></div>
            <div className="top-links">
              <Link to="/register" target="_blank" className="btn">Register</Link>
              <Link to="/login" target="_blank" className="btn">Login</Link>
              {user && <button className="btn" onClick={logout}>Logout</button>}
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={
            filtered.length ? (
              <div className="grid">
                {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
              </div>
            ) : <div className="empty">No products match your search.</div>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/tos" element={<TOS />} />
        </Routes>
      </main>

      <div className="container footer">
        <Link to="/terms"><button className="secondary">Terms & Conditions</button></Link>
        <Link to="/tos"><button className="secondary">Terms of Service</button></Link>
      </div>
    </div>
  )
}