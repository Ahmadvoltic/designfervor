import React from 'react'

const SubTitle = ({text="SubHeading",textSize="[32px]", textColor="text-white",additionalStyling}) => {
  return (
    <p className={`font-medium text-2xl sm:text-${textSize} leading-5 ${textColor} ${additionalStyling}`}>
      {text}
    </p>
  )
}

export default SubTitle
