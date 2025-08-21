import React from 'react'

export default function ProductCard({ product, onAdd }){
  return (
    <div className="card">
      <img src={product.image} alt={product.name} loading="lazy" />
      <div className="body">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:8}}>
          <strong>{product.name}</strong>
          <span className="pill">#{product.id}</span>
        </div>
        <div className="price">₹{product.price}</div>
        <button onClick={() => onAdd(product)}>Add to Cart</button>
      </div>
    </div>
  )
}