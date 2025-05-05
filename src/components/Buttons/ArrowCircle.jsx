import { ArrowIcon } from '@/assets/icons'
import React from 'react'

const ArrowCircle = () => {
  return (
    <div className={`size-11 overflow-hidden rounded-full bg-secondary relative`}>
      <span className='arrowAni group-hover:rotate-45 transition-all duration-200'>
      <ArrowIcon />
      </span>
    </div>
  )
}

export default ArrowCircle
