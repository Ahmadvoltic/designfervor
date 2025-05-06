import { SmallStarIcon } from "@/assets/icons";
import { MainBackground } from "@/assets/images";
import Description from "@/components/Texts/Description";
import SecondaryText from "@/components/Texts/SecondaryText";
import Image from "next/image";
import React from "react";

const GlobalReach = () => {
  const GlobalReachPoints = [
    {
      label: "Happy Clients",
      value: "40K",
    },
    {
      label: "Project Completed",
      value: "50K",
    },
    {
      label: "Team Members",
      value: "245",
    },
    {
      label: "Digital Products",
      value: "550",
    },
  ];

  return (
    <div className="w-full h-auto px-5">
      <div
        data-aos="zoom-out-up"
        className="w-full h-auto rounded-[36px] py-[60px] px-12 relative overflow-hidden"
      >
        <Image
          width={1440}
          height={1440}
          alt="DarkBackground"
          className="w-full h-full object-cover absolute top-0 left-0 -z-10"
          src={MainBackground}
        />
        <div className="container mx-auto flex flex-col xl:flex-row justify-center gap-12">
          <div className="w-[70vw] lg:w-[529px] h-auto flex flex-col gap-6">
            <p
              data-aos="fade-up"
              data-aos-delay="500"
              className="font-medium text-[33px] uppercase text-white"
            >
              Global Reach, Unmatched Excellence
            </p>
            <Description
              dataAos={`fade-up`}
              dataAosDelay={600}
              textColor="text-white"
              text="Innovative designs align with user expectations to ensure satisfaction, usability, and impactful results. We deliver solutions that balance aesthetics and functionality."
            />
          </div>
          <div className="flex-1 h-auto grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 lg:gap-y-[60px]">
            {GlobalReachPoints.map((v, i) => {
              return (
                <div
                  key={i}
                  className="w-auto h-auto flex justify-start items-center lg:items-end gap-2.5"
                >
                  <SecondaryText
                    dataAos={`fade-up`}
                    dataAosDelay={550}
                    textColor="text-white"
                    text={v.value}
                    additionalStyling={`leading-[60px]`}
                  />
                  <div
                    data-aos="fade-right"
                    data-aos-delay="1400"
                    className="w-auto h-auto flex flex-row gap-3 lg:gap-0 lg:flex-col"
                  >
                    <SmallStarIcon width="20" height="20" fill="white" />
                    <Description
                      textColor="text-primary"
                      text={v.label}
                      additionalStyling={`Poppins`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalReach;
