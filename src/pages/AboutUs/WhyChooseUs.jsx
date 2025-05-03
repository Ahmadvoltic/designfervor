import Description from "@/components/Texts/Description";
import React from "react";

const WhyChooseUs = () => {
  return (
    <div className="w-full h-auto pt-25 px-12 overflow-hidden">
      <div className="container mx-auto h-auto flex justify-center gap-12 items-start">
        <div className="w-[532px] h-[301px] relative overflow-hidden">
          <div className="w-[420px] h-[245px] rounded-[28px] bg-[#FB9600] absolute top-0 left-0 z-20"></div>
          <div className="w-[420px] h-[245px] rounded-[28px] bg-[#CCFF00] absolute bottom-0 right-0 z-10"></div>
        </div>
        <div className="flex-1 h-auto flex flex-col gap-6">
          <p className="font-semibold text-base leading-5 text-black uppercase">
            Why Choose Us
          </p>
          <p className="font-medium text-[36px] text-black uppercase">
            Highly experienced people with us
          </p>
          <Description
            text="Our team applies its extensive experience to provide expert consultancy, helping you build stronger, more effective strategies. Through years of industry experience, we've honed our skills and learned that success is built on the ability to adapt across various channels."
          />
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
