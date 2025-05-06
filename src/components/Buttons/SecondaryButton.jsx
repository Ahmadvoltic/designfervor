import { SecondaryButtonArrow } from "@/assets/icons";
import { useRouter } from "next/navigation";
import React from "react";

const SecondaryButton = ({
  width = "w-full",
  textColor = "text-white",
  buttonText = "Secondary Button",
  dataAos,
  dataAosDelay,
  goto, 
}) => {
  const router = useRouter()
  return (
    <button
      onClick={()=>router.push(goto)}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      className={`${width} h-12 rounded-full flex justify-center items-center gap-1 border-2 border-solid border-primary cursor-pointer`}
    >
      <p className={`font-medium text-base ${textColor} Poppins`}>
        {buttonText}
      </p>
      <SecondaryButtonArrow />
    </button>
  );
};

export default SecondaryButton;
