'use client'
import React, { useEffect, useState } from 'react'

const deals = [
  '🔥 50% off on all electronics!',
  '🚚 Free shipping on orders over $100!',
  '🕒 Limited time offer - Buy 1 Get 1 Free!',
]

const AutoDealText = () => {
  const [dealIndex, setDealIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDealIndex((prev) => (prev + 1) % deals.length)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-yellow-100 text-yellow-800 text-lg font-semibold p-4 rounded mb-6 text-center">
      {deals[dealIndex]}
    </div>
  )
}

export default AutoDealText
