'use client'
import React from 'react'
import AutoImageSlider from './components/AutoImageSlider'
import AutoDealText from './components/AutoDealText'

const HomePage = () => {
  return (
    <div className="text-center">
      <AutoImageSlider />
      <AutoDealText />
      <h2 className="text-3xl font-bold mb-4">Welcome to MyStore of Shahzaib Hassan</h2>
      <p className="text-gray-700">
        Shop our latest collections with amazing deals updated live!
      </p>
    </div>
  )
}

export default HomePage
