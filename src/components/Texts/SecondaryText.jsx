import React from "react";

const SecondaryText = ({ text = "Secondary Text",textColor="text-black", additionalStyling, dataAos, dataAosDelay }) => {
  return (
    <p
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      className={`font-medium text-4xl sm:text-4xl md:text-5xl xl:text-6xl leading-[44px] sm:leading-5 md:leading-[54px] uppercase ${textColor} ${additionalStyling}`}
    >
      {text}
    </p>
  );
};

export default SecondaryText;
