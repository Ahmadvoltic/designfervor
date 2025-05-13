import React from "react";
import Description from "./Texts/Description";
import SecondaryText from "./Texts/SecondaryText";
import PrimaryButton from "./Buttons/PrimaryButton";
import Image from "next/image";
import { Mobile1 } from "@/assets/images";
import ButterflyLoader from "./ButterflyLoader";

const ImageWithText = ({
  sectionTitle,
  sectionDesc,
  sectionImage,
  projects,
  customers,
  successRate,
}) => {
  const ProgressDetails = [
    { title: "Project Completed", value: `${projects}+` },
    { title: "Happy Customer", value: `${customers}+` },
    { title: "Success Rate", value: `${successRate}%` },
  ];
  return (
    <div
      className={`w-full h-auto py-5 sm:py-7 md:py-10 lg:py-12 xl:py-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 overflow-hidden`}
    >
      <div className="container mx-auto flex flex-col xl:flex-row justify-center items-center gap-12">
        <div className="w-full h-auto flex flex-col gap-6 sm:gap-12">
          <div className="w-full h-auto flex flex-col gap-4 sm:gap-6">
            <p
              data-aos="fade-right"
              className={`font-semibold text-4xl sm:text-[44px] leading-[44px] sm:leading-5 text-black`}
            >
              {sectionTitle}
            </p>
            <Description
              dataAos={`fade-right`}
              dataAosDelay={100}
              text={sectionDesc}
            />
          </div>
          <div
            data-aos="fade-right"
            data-aos-delay="200"
            className="w-full h-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-6"
          >
            {ProgressDetails.map((v, i) => {
              return (
                <div
                  key={i}
                  className={`w-full h-auto py-5 rounded-2xl flex flex-col justify-center items-center gap-4 bg-[#CCFF001A] border-2 border-solid border-primary`}
                >
                  <SecondaryText text={v.value} />
                  <Description text={v.title} />
                </div>
              );
            })}
          </div>
          <PrimaryButton
            dataAos={`fade-right`}
            dataAosDelay={300}
            buttonText="Let's Talk About Your Project"
          />
        </div>

        <div
          data-aos="fade-up"
          className="w-full h-[380px] sm:h-[571px] rounded-3xl overflow-hidden relative"
        >
          <Image
            width={1000}
            height={1000}
            alt="Mobile"
            className="w-full h-full object-cover"
            src={sectionImage}
            priority={false}
            loading="lazy"
            onLoad={()=>{<ButterflyLoader/>}}
          />

          <div className="w-full h-full absolute top-0 left-0 flex justify-between items-center">
            <div className="w-3 h-full bg-white -z-50" />
            <div className="w-3 h-full bg-white" />
            <div className="w-3 h-full bg-white" />
            <div className="w-3 h-full bg-white -z-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageWithText;
