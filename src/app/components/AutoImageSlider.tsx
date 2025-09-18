'use client'
import React, { useEffect, useState } from 'react'

const images = ['/Laptop.jpg', '/product.webp', '/product2.jpg']

const AutoImageSlider = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <img
      src={images[index]}
      alt={`Banner ${index + 1}`}
      className="w-400 h-64 object-cover rounded-md shadow mb-6"
    />
  )
}

export default AutoImageSlider
