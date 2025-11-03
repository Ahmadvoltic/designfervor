'use client'
import { TeamMember } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import Description from "@/components/Texts/Description";
import Image from "next/image";
import React from "react";

const WhyChooseUs = () => {
  return (
    <div className="w-full h-auto pt-5 sm:pt-7 md:pt-10 lg:pt-12 xl:pt-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 overflow-hidden">
      {/* <div className="container mx-auto h-auto flex flex-col xl:flex-row justify-center items-center gap-12 xl:items-start">
        <div className="w-[90vw] md:w-[532px] h-[301px] relative">
          <div
            data-aos="fade-right"
            className="w-[65vw] md:w-[420px] h-[200px] md:h-[245px] rounded-[28px] bg-[#FB9600] absolute top-0 left-0 z-20"
          >
            <Image
              width={400}
              height={300}
              alt="Team Member"
              className="w-full h-full object-contain"
              src={TeamMember}
                priority={false} 
  loading="lazy"
  onLoad={()=>{<ButterflyLoader/>}}
            />
            <p className="font-semibold text-sm leading-5 text-white uppercase absolute z-30 bottom-[30px] left-2.5">
              Fahad Nakash
            </p>
          </div>
          <div
            data-aos="fade-left"
            className="w-[65vw] md:w-[420px] h-[200px] md:h-[245px] rounded-[28px] bg-[#CCFF00] absolute bottom-0 right-0 z-10"
          ></div>
        </div>
        <div className="flex-1 h-auto flex flex-col gap-6">
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="font-semibold text-base leading-5 text-black uppercase"
          >
            Why Choose Us
          </p>
          <p
            data-aos="fade-up"
            data-aos-delay="500"
            className="font-medium text-[36px] text-black uppercase"
          >
            Highly experienced people with us
          </p>
          <Description
            dataAos={`fade-up`}
            dataAosDelay={600}
            text="Our team applies its extensive experience to provide expert consultancy, helping you build stronger, more effective strategies. Through years of industry experience, we've honed our skills and learned that success is built on the ability to adapt across various channels."
          />
        </div>
      </div> */}
    </div>
  );
};

export default WhyChooseUs;
