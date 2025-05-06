"use client";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import Eyes from "@/components/Eyes";
import Gear from "@/components/Gear";
import Description from "@/components/Texts/Description";
import { useRouter } from "next/navigation";
import React from "react";

const NotFoundSection = () => {
  const router = useRouter();
  return (
    <div className="w-[80vw] md:w-[950px] h-full flex flex-col gap-6 items-center justify-center">
      <div className="w-fit h-auto flex justify-center items-center gap-4">
        <p
          className="font-medium text-[80px] sm:text-[90px] md:text-[110px] xl:text-[140px] uppercase text-white text-center"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          404
        </p>
        <Gear />
      </div>
      <div className="w-fit h-auto flex justify-center flex-wrap items-center gap-4">
        <p
          className="font-medium text-4xl sm:text-4xl md:text-5xl xl:text-6xl leading-[64px] text-white text-center uppercase flex items-center gap-2"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <Eyes />
          ps!
        </p>
        <p
          className="font-medium text-4xl sm:text-4xl md:text-5xl xl:text-6xl leading-[64px] text-white text-center uppercase flex items-center gap-2"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Pages Not Found!
        </p>
      </div>
      <Description
        dataAos={`fade-up`}
        dataAosDelay={350}
        textColor="text-white"
        text="Something went wrong. It's look that your requested could not be found. It's look like the link is broken or the page is removed."
        additionalStyling="text-center"
      />
      <PrimaryButton
        onClick={() => router.push("/")}
        dataAos={`fade-up`}
        dataAosDelay={400}
        buttonText="Go to Home"
      />
    </div>
  );
};

export default NotFoundSection;
