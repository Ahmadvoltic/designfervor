import Image from 'next/image'
import React from 'react'
import PrimaryButton from './Buttons/PrimaryButton'
import { Logo } from '@/assets/images'

const Navbar = () => {
  return (
    <nav className='w-full h-auto py-5 px-25 overflow-hidden'>
      <div className='container mx-auto w-full h-auto flex justify-between items-center gap-2.5'>
        {/* Logo */}
        <div className='w-[123px] h-[38.02px] overflow-hidden flex justify-start items-center'>
          <Image width={130} height={50} alt='Tingle_Logo' className='w-full h-full object-contain' src={Logo} />
        </div>
        {/* Meeting Button */}
        <PrimaryButton buttonText='Book a Meeting with Us' />
      </div>
    </nav>
  )
}

export default Navbar
