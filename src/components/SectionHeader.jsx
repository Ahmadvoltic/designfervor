import { SmallStarIcon } from '@/assets/icons'
import React from 'react'
import SecondaryText from './Texts/SecondaryText'
import Description from './Texts/Description'
import PrimaryButton from './Buttons/PrimaryButton'

const SectionHeader = ({title="Section Header",titleColor="text-white",desc="This is description",descColor="text-white",buttonText="Let's Talk About Your Project"}) => {
  return (
    <div className='w-full h-auto flex flex-col lg:flex-row justify-between items-start gap-4 lg:gap-0'>
      <div data-aos="fade-right" className='flex-1 h-auto flex justify-start items-center gap-2.5'>
        <SmallStarIcon width='40' height='40' fill='#CCFF00' />
        <SecondaryText textColor={titleColor} text={title} />
      </div>
      <div data-aos="fade-left" className='w-[85vw] sm:w-[513px] h-auto flex flex-col gap-3 lg:gap-6'>
        <Description  text={desc} textColor={descColor} />
        <PrimaryButton buttonText={buttonText} />
      </div>
    </div>
  )
}

export default SectionHeader
