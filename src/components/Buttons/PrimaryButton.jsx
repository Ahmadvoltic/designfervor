"use client";
import React from "react";
import ArrowCircle from "./ArrowCircle";
import { useRouter } from "next/navigation";

const PrimaryButton = ({
  buttonText = "Primary Button",
  width = "w-fit",
  additionalStyling,
  dataAos,
  dataAosDelay,
  onClick,
  goto = "https://calendly.com/voltic-ai/design-tingle",
}) => {
  const router = useRouter();
  return (
    <button
    onClick={() => {
      if (onClick) {
        onClick();
      } else {
        router.push(goto);
      }
    }}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      className={`anibutton ${width} h-[52px] transition-all duration-300 rounded-full text-black bg-primary border-none cursor-pointer overflow-hidden pr-1 pl-4 flex justify-between items-center gap-2.5 font-medium text-base Poppins ${additionalStyling}`}
    >
      {buttonText}
      <span className="anibutton__icon-wrapper size-11 rounded-full relative bg-secondary text-white flex justify-center items-center">
        <svg
          width="21"
          height="21"
          viewBox="0 0 21 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="anibutton__icon-svg"
        >
          <path
            d="M16.9348 6.36016L2.9674 20.3275L0.672395 18.0325L14.6398 4.06516L2.32938 4.06516L2.32938 0.82003L20.1799 0.820031L20.1799 18.6705L16.9348 18.6705L16.9348 6.36016Z"
            fill="white"
          />
        </svg>
        <svg
          width="21"
          height="21"
          viewBox="0 0 21 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="anibutton__icon-svg anibutton__icon-svg--copy"
        >
          <path
            d="M16.9348 6.36016L2.9674 20.3275L0.672395 18.0325L14.6398 4.06516L2.32938 4.06516L2.32938 0.82003L20.1799 0.820031L20.1799 18.6705L16.9348 18.6705L16.9348 6.36016Z"
            fill="white"
          />
        </svg>
      </span>
    </button>
  );
};

export default PrimaryButton;

// import React from "react";
// import ArrowCircle from "./ArrowCircle";

// const PrimaryButton = ({
//   buttonText = "Primary Button",
//   width = "w-fit",
//   additionalStyling,
//   dataAos,
//   dataAosDelay,
//   onClick
// }) => {
//   return (
//     <button
//       onClick={onClick}
//       data-aos={dataAos}
//       data-aos-delay={dataAosDelay}
//       className={`${width} h-[52px] rounded-full pr-1 pl-4 flex justify-center items-center gap-2.5 bg-primary cursor-pointer ${additionalStyling} group`}
//     >
//       <p
//         className={`Poppins font-medium text-sm whitespace-nowrap md:text-base text-black`}
//       >
//         {buttonText}
//       </p>
//       <ArrowCircle />
//     </button>
//   );
// };

// export default PrimaryButton;
