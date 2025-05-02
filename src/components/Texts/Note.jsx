import React from 'react'

const Note = ({text="This is note", textColor="text-white",additionalStyling}) => {
  return (
    <p className={`font-normal text-base ${textColor} ${additionalStyling}`}>
      {text}
    </p>
  )
}

export default Note
