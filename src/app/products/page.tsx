'use client'
import React from 'react'

const ProductsPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded shadow">📱 Smart Phone</div>
        <div className="border p-4 rounded shadow">💻 Laptop</div>
        <div className="border p-4 rounded shadow">🎧 Headphones</div>
      </div>
    </div>
  )
}

export default ProductsPage
