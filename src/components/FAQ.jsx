"use client";
import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import FaqItem from "./FaqItem";
import Image from "next/image";
import { MainBackground } from "@/assets/images";
import Question from "./Texts/Question";
import Description from "./Texts/Description";
import SecondaryButton from "./Buttons/SecondaryButton";
import dynamic from "next/dynamic";
import ButterflyLoader from "./ButterflyLoader";

const VideoPlayer = dynamic(
  () => import("@/components/VideoPlayer/VideoPlayer"),
  {
    ssr: false,
  }
);

const FAQ = () => {
  const faqs = [
    {
      question: "What services does DesignFervor offer?",
      answer:
        "DesignFervor delivers a wide range of creative services to help businesses level up their brand and digital presence. Our core offerings include UI/UX design, graphic design, web design, motion graphics, and animation. Whether you need a full website, a standout brand identity, or dynamic visuals, we've got you covered.",
    },
    {
      question: "How does the design process work?",
      answer:
        "DesignFervor delivers a wide range of creative services to help businesses level up their brand and digital presence. Our core offerings include UI/UX design, graphic design, web design, motion graphics, and animation. Whether you need a full website, a standout brand identity, or dynamic visuals, we've got you covered.",
    },
    {
      question: "Can I request revisions during the project?",
      answer:
        "DesignFervor delivers a wide range of creative services to help businesses level up their brand and digital presence. Our core offerings include UI/UX design, graphic design, web design, motion graphics, and animation. Whether you need a full website, a standout brand identity, or dynamic visuals, we've got you covered.",
    },
    {
      question: "What types of businesses do you typically work with?",
      answer:
        "DesignFervor delivers a wide range of creative services to help businesses level up their brand and digital presence. Our core offerings include UI/UX design, graphic design, web design, motion graphics, and animation. Whether you need a full website, a standout brand identity, or dynamic visuals, we've got you covered.",
    },
    {
      question: "What's your pricing like?",
      answer:
        "DesignFervor delivers a wide range of creative services to help businesses level up their brand and digital presence. Our core offerings include UI/UX design, graphic design, web design, motion graphics, and animation. Whether you need a full website, a standout brand identity, or dynamic visuals, we've got you covered.",
    },
  ];

  const [openItems, setOpenItems] = useState([0]);
  const [openItem, setOpenItem] = useState(0);

  const handleToggleOld = (index) => {
    setOpenItems(
      (prevOpenItems) =>
        prevOpenItems.includes(index)
          ? prevOpenItems.filter((item) => item !== index) // Close if already open
          : [...prevOpenItems, index] // Open if not already open
    );
  };

  const handleToggle = (index) => {
    setOpenItem((prevIndex) => (prevIndex === index ? null : index));
  };

  const FAQ_Video = "/videos/FAQ_Video.mp4";

  return (
    <div className="w-full h-auto pt-5 sm:pt-7 md:pt-10 lg:pt-12 xl:pt-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 overflow-hidden">
      <div className="container mx-auto flex flex-col gap-12">
        <SectionHeader
          title="FAQ'S"
          titleColor="text-black"
          desc="Find Answers to Common Questions About Our Services"
          descColor="text-black"
        />
        <div className="w-full h-auto flex flex-col xl:flex-row justify-between gap-12">
          <div
            data-aos="fade-up"
            className="w-full xl:w-[778px] h-auto flex flex-col gap-2 md:gap-4 xl:gap-6"
          >
            {faqs.map((v, i) => {
              return (
                <FaqItem
                  key={i}
                  keyValue={i}
                  question={v.question}
                  answer={v.answer}
                  //   isOpen={openItems.includes(i)}
                  isOpen={openItem === i}
                  onToggle={() => handleToggle(i)}
                />
              );
            })}
          </div>
          <div className="flex-1 flex-grow relative rounded-3xl p-8 flex flex-col gap-5 overflow-hidden">
            <Image
              width={1440}
              height={1440}
              alt="DarkBackground"
              className="w-full h-full object-cover absolute top-0 left-0 -z-10"
              src={MainBackground}
              priority={false}
              loading="lazy"
              onLoad={()=>{<ButterflyLoader/>}}
            />
            <div
              data-aos="fade-down"
              className="w-full h-auto flex flex-col gap-4"
            >
              <Question textColor="text-white" text="Q&A" />
              <Description
                textColor="text-white"
                text="If you have any more questions or need something clarified, feel free to reach out. We’d love to hear from you!"
              />
            </div>
            <div className="w-full h-full rounded-xl overflow-hidden flex justify-center items-center">
              {/* <VideoPlayer
                additionalStyling={"w-full h-full object-cover"}
                src={FAQ_Video}
              /> */}
              {/* <video
                autoPlay
                muted
                loop
                className="w-full h-full object-cover"
               preload="auto"
                src={FAQ_Video}
              ></video> */}
            </div>
            <SecondaryButton
              largerHeight={`2xl:h-15`}
              goto={`/contact-us`}
              dataAos={`fade-up`}
              buttonText="Contact Us"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
