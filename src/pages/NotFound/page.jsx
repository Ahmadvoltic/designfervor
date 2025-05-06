import PrimaryHero from '@/components/PrimaryHero'
import React from 'react'

const NotFound = () => {
  return (
    <div className="w-full h-screen py-5 overflow-hidden absolute top-0 left-0 bg-white z-[200]">
      <PrimaryHero
                addSection="NotFound"
                primaryHeight='h-full'
      />
    </div>
  )
}

export default NotFound
