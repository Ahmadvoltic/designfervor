import React from "react";

const Description = ({
  text = "This is description",
  textColor = "text-black",
  additionalStyling,
  dataAos,
  dataAosDelay
}) => {
  return (
    <p
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      className={`Poppins font-normal text-sm md:text-lg lg:text-xl ${textColor} ${additionalStyling}`}
    >
      {text}
    </p>
  );
};

export default Description;
