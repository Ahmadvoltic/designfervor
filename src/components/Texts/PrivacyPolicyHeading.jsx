import React from 'react'

const PrivacyPolicyHeading = ({text="Privacy Policy Heading",additionalStyling}) => {
  return (
    <p className={`font-medium text-xl sm:text-[28px] leading-[29px] text-black Poppins ${additionalStyling}`}>
      {text}
    </p>
  )
}

export default PrivacyPolicyHeading
