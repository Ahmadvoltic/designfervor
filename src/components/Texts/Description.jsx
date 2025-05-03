import React from "react";

const Description = ({ text = "This is description",textColor="text-black", additionalStyling }) => {
  return (
    <p
      className={`Poppins font-normal text-sm md:text-lg lg:text-xl ${textColor} ${additionalStyling}`}
    >
      {text}
    </p>
  );
};

export default Description;
