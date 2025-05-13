"use client";
import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import Image from "next/image";
import { MainBackground, User, User2 } from "@/assets/images";
import { CommaIcon } from "@/assets/icons";
import SubTitle from "./Texts/SubTitle";
import ButterflyLoader from "./ButterflyLoader";

const Testimonial = () => {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="w-full h-auto pt-5 sm:pt-7 md:pt-10 lg:pt-12 xl:pt-25 overflow-hidden flex flex-col gap-12">
      <div className="w-full h-auto px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25">
        <div className="container mx-auto h-auto">
          <SectionHeader
            title="Testimonials"
            titleColor="text-black"
            desc="See What Our Happy Clients Have to Say About Our Quality and Service"
            descColor="text-black"
          />
        </div>
      </div>
      <div
        data-aos="zoom-out-up"
        className="w-full h-auto px-5 overflow-hidden"
      >
        <div className="w-full h-auto rounded-[36px] py-[60px] px-12 flex flex-col justify-center items-center gap-[60px] relative overflow-hidden">
          <Image
            width={1440}
            height={1440}
            alt="DarkBackground"
            className="w-full h-full object-cover absolute top-0 left-0 -z-10"
            src={MainBackground}
            priority={false}
            loading="lazy"
            onLoad={() => {
              <ButterflyLoader />;
            }}
          />
          <CommaIcon />
          <p
            data-aos="fade-up"
            data-aos-delay="500"
            className="w-[70vw] xl:w-[1192px] font-normal text-base md:text-2xl text-white Poppins text-center"
          >
            {clicked ? (
              <>
                The support team was outstanding! I was genuinely pleased with
                my acquisition, particularly given the short notice. It arrived
                promptly, and upon unboxing, I was delighted with both the
                aesthetic and dimensions. The person who received it felt the
                same way.
              </>
            ) : (
              <>
                Excellent customer service and I was really impressed and happy
                with my purchase especially as it was a last minute order which
                got to me in time, and when it arrived I was very happy with the
                design and size and so was the recipient .
              </>
            )}
          </p>

          <div data-aos="fade-up" data-aos-delay="600" className="w-fit h-auto">
            <div className="w-auto h-auto flex justify-between items-center gap-5">
              <div
                onClick={() => setClicked(false)}
                className="w-auto h-auto flex flex-col items-center  lg:flex-row lg:justify-start lg:items-start gap-2 cursor-pointer"
              >
                <Image
                  width={42}
                  height={42}
                  alt="User"
                  className="size-[42px] rounded-full"
                  src={User}
                  priority={false} 
                  loading="lazy"
                  onLoad={()=>{<ButterflyLoader/>}}
                />
                <div className="w-fit h-auto flex flex-col gap-1">
                  <SubTitle
                    textSize={`${clicked ? "[28px]" : "2xl"}`}
                    textColor={`${clicked ? "text-white" : "text-primary"}`}
                    text="Milano Joe"
                    additionalStyling={"text-center"}
                  />
                  <p className="font-normal text-center lg:text-start text-xs text-white Poppins">
                    Creative Director
                  </p>
                </div>
              </div>
              <div
                onClick={() => setClicked(true)}
                className="w-auto h-auto flex flex-col items-center  lg:flex-row lg:justify-start lg:items-start gap-2 cursor-pointer"
              >
                <Image
                  width={42}
                  height={42}
                  alt="User"
                  className="size-[42px] rounded-full"
                  
                  src={User2}
                  priority={false} 
                  loading="lazy"
                  onLoad={()=>{<ButterflyLoader/>}}
                />
                <div className="w-fit h-auto flex flex-col gap-1">
                  <SubTitle
                    textSize={`${clicked ? "2xl" : "[28px]"}`}
                    textColor={`${clicked ? "text-primary" : "text-white"}`}
                    text="Sara Obito"
                    additionalStyling={"text-center"}
                  />
                  <p className="font-normal text-center lg:text-start text-xs text-white Poppins">
                    Marketing Director
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full py-2.5 h-auto relative">
              <hr
                className={` w-[125px] sm:w-[177px] border-2 border-primary transition-all duration-200 absolute top-[8px] ${
                  clicked ? "right-0" : "left-0"
                }`}
              />
              <hr className="border-[#ACACAC66]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
