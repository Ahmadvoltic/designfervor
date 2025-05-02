import React from "react";

const SecondaryText = ({ text = "Secondary Text",textColor="text-black", additionalStyling }) => {
  return (
    <p
      className={`font-medium text-6xl leading-5 uppercase ${textColor} ${additionalStyling}`}
    >
      {text}
    </p>
  );
};

export default SecondaryText;
