'use client'
import { FooterBg } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import React from "react";

const steps = [
  {
    id: 1,
    title: "Project idea",
    description:
      "The process starts with a detailed discussion with the client to understand their idea, goals, and vision for the project.",
    bgColor: "bg-black",
    textColor: "text-white",
    titleColor: "text-primary",
  },
  {
    id: 2,
    title: "Designers On Demand",
    description:
      "User-friendly, interactive software simplifies the graphic design hiring process, saving time and speeding up content creation.",
    bgColor: "bg-secondary",
    textColor: "text-white",
    titleColor: "text-white",
  },
  {
    id: 3,
    title: "Launch",
    description:
      "Access unlimited graphic design, custom illustrations, and motion graphics—no hidden fees, no contracts, no hassle!",
    bgColor: "bg-black",
    textColor: "text-white",
    titleColor: "text-primary",
  },
];

const OurProcess = () => {
  return (
    <div className="relative w-full px-5 min-h-[400px] overflow-hidden">
      {" "}
      {/* Added min-height */}
      {/* Background Image Container */}
      <div className="absolute rounded-[36px] mx-[20px] inset-0 z-0">
        {" "}
        {/* Added proper positioning */}
        <Image
          src={FooterBg || "/fallback-image.jpg"}
          alt="background image"
          fill
          onLoad={()=>{<ButterflyLoader/>}}
          className="rounded-[36px]"
          style={{ objectFit: "cover" }}
        />
      </div>
      {/* Content Container */}
      <div className="w-full px-5 sm:px-7 md:px-10 lg:px-12 2xl:px-0 2xl:container 2xl:mx-auto relative z-10 py-15 flex flex-col gap-[60px]">
        {" "}
        {/* Added relative and padding */}
        <SectionHeader
          title="Our Process"
          desc="A streamlined approach to delivering tailored design solutions."
        />
        <div className="lg:flex w-full grid gap-6 py-8">
          {steps.map((step, i) => (
            <div
              data-aos={
                i === 0 ? "fade-up-right" : i === 1 ? "fade-up" : "fade-up-left"
              }
              key={step.id}
              className={`${step.bgColor} rounded-[24px] flex flex-col px-4 pt-4 pb-8 gap-5  relative`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`${step.titleColor} text-[28px] font-medium `}>
                  {step.title}
                </h3>
                <div
                  className={`flex justify-end ${
                    step.id === 2 ? "hidden" : "block"
                  }`}
                >
                  <div className="  h-12 w-12 text-[28px] rounded-full bg-white text-black flex items-center justify-center font-bold">
                    {step.id}
                  </div>
                </div>
              </div>
              <p className={`${step.textColor} text-xl Poppins`}>
                {step.description}
              </p>

              <div
                className={`w-full flex justify-end ${
                  step.id === 2 ? "block" : "hidden"
                }`}
              >
                <div className=" h-12 w-12 rounded-full text-[28px]  bg-primary text-[#601FE9] flex items-center justify-center font-bold">
                  {step.id}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <p data-aos="fade-right" className="text-[30px] md:text-[58px] md:leading-[72px] uppercase font-medium text-white tracking-wide">
            We work closely with clients
            <br />
            to understand their goals and
            <br />
            needs, <span className="text-primary">adapting</span> our
            <br />
            streamlined process based on
            <br />
            <span className="text-primary">project</span> complexity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurProcess;
