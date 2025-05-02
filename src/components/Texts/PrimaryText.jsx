import React from "react";

const PrimaryText = ({ text = "Primary Text",textSize="132px",textColor="text-black", additionalStyling }) => {
  return (
    <p
      className={`font-semibold text-${textSize} leading-[136px] ${textColor} ${additionalStyling}`}
    >
      {text}
    </p>
  );
};

export default PrimaryText;
