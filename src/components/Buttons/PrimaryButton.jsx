import React from "react";
import ArrowCircle from "./ArrowCircle";

const PrimaryButton = ({
  buttonText = "Primary Button",
  width = "w-fit",
  additionalStyling,
  dataAos,
  dataAosDelay
}) => {
  return (
    <button
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      className={`${width} h-[52px] rounded-full pr-1 pl-4 flex justify-center items-center gap-2.5 bg-primary cursor-pointer ${additionalStyling} group`}
    >
      <p
        className={`Poppins font-medium text-sm whitespace-nowrap md:text-base text-black`}
      >
        {buttonText}
      </p>
      <ArrowCircle />
    </button>
  );
};

export default PrimaryButton;
