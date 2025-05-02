import React from 'react'
import ArrowCircle from './ArrowCircle'

const PrimaryButton = ({buttonText="Primary Button"}) => {
  return (
    <button className={`w-fit h-[52px] rounded-full pr-1 pl-4 flex justify-center items-center gap-2.5 bg-primary`}>
      <p className={`Poppins font-medium text-base text-black`}>{buttonText}</p>
      <ArrowCircle />
    </button>
  )
}

export default PrimaryButton
