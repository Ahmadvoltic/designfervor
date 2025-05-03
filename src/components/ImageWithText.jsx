import React from "react";
import Description from "./Texts/Description";
import SecondaryText from "./Texts/SecondaryText";
import PrimaryButton from "./Buttons/PrimaryButton";
import Image from "next/image";
import { Mobile1 } from "@/assets/images";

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
    <div className={`w-full h-auto py-25 px-12`}>
      <div className="container mx-auto flex justify-center items-center gap-12">
        <div className="w-full h-auto flex flex-col gap-12">
          <div className="w-full h-auto flex flex-col gap-6">
            <p className={`font-semibold text-[44px] leading-5 text-black`}>
              {sectionTitle}
            </p>
            <Description text={sectionDesc} />
          </div>
          <div className="w-full h-auto flex justify-between items-center gap-6">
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
          <PrimaryButton buttonText="Let's Talk About Your Project" />
        </div>

        <div className="w-full h-[571px] rounded-3xl overflow-hidden relative">
            <Image
              width={1000}
              height={1000}
              alt="Mobile"
              className="w-full h-full object-cover"
              src={sectionImage}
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
