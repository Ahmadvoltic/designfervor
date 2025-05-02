import { MainBackground } from '@/assets/images'
import Image from 'next/image'
import React from 'react'
import SecondaryText from './Texts/SecondaryText'
import Description from './Texts/Description'
import PrimaryButton from './Buttons/PrimaryButton'

const PrimaryHero = () => {

  const UIUX_Video = "/videos/UIUX_Video.mp4"

  return (
    <div className='w-full h-auto px-5 overflow-hidden'>
        <div className='w-full h-auto rounded-[36px] flex flex-col items-center p-12 pt-[60px] gap-[60px] relative overflow-hidden'>
          {/* Absolute Background Image */}
          <Image
            width={1440}
            height={1440}
            alt='DarkBackground'
            className='w-full h-full object-cover absolute top-0 left-0 -z-10'
            src={MainBackground}
          />

          <div className='w-[670px] h-auto flex flex-col gap-6 items-center'>
           <SecondaryText text='Ui\UX Design' textColor='text-white'  />
           <Description textColor='text-white' text='We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.' />
           <PrimaryButton buttonText="Let's Talk About Your Project" />
          </div>

          <div className='w-full h-[900px] rounded-[36px] flex justify-center items-center overflow-hidden'>
            <video src={UIUX_Video} autoPlay muted loop className='w-full h-full object-cover' ></video>
          </div>


        </div>
    </div>
  )
}

export default PrimaryHero
