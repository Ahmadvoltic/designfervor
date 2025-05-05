import React from 'react'

const Question = ({text="SubHeading",textColor="text-black",additionalStyling}) => {
  return (
    <p className={`font-semibold text-xl md:text-[28px] leading-5 ${textColor} ${additionalStyling}`}>
      {text}
    </p>
  )
}

export default Question
