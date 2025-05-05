import React from "react";

const PrivacyPolicyDesc = ({ text, boldText, additionalStyling }) => {
  return (
    <p
      className={`font-normal text-sm sm:text-lg leading-[29px] text-black Poppins ${additionalStyling}`}
    >
      {boldText && <span className="font-medium">{boldText}</span>}
      {text && text}
    </p>
  );
};

export default PrivacyPolicyDesc;
