"use client";
import { MainBackground } from "@/assets/images";
import Image from "next/image";
import React from "react";
import SecondaryText from "./Texts/SecondaryText";
import Description from "./Texts/Description";
import PrimaryButton from "./Buttons/PrimaryButton";
import PricingCards from "@/pages/Pricing/PricingCards";
import ContactForm from "@/pages/ContactUs/ContactForm";
import NotFoundSection from "@/pages/NotFound/NotFoundSection";
import dynamic from "next/dynamic";
import ButterflyLoader from "./ButterflyLoader";

const VideoPlayer = dynamic(
  () => import("@/components/VideoPlayer/VideoPlayer"),
  {
    ssr: false,
  }
);

const PrimaryHero = ({
  primaryText,
  primaryDesc,
  primaryVideo,
  addSection,
  primaryHeight = "h-auto",
  setIsSubmitting,
  setIsSubmitted,
  setIsError,
  needButton = true,
}) => {
  return (
    <div
      className={`w-full ${primaryHeight} overflow-hidden paddingAni`}
      id="MainPrimarySection"
    >
      <div
        className={`w-full ${primaryHeight} rounded-[36px] flex flex-col items-center p-5 sm:p-12 pt-[60px] gap-[60px] relative overflow-hidden`}
      >
        {/* Absolute Background Image */}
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

        {primaryText && primaryDesc && (
          <div className="w-[80vw] md:w-[670px] h-auto flex flex-col gap-6 items-center">
            <SecondaryText
              dataAos={`fade-up`}
              dataAosDelay={300}
              text={primaryText}
              textColor="text-white"
              additionalStyling={`text-center`}
            />
            <Description
              dataAos={`fade-up`}
              dataAosDelay={350}
              textColor="text-white"
              text={primaryDesc}
              additionalStyling="text-center"
            />
            {needButton && (
              <PrimaryButton
                dataAos={`fade-up`}
                dataAosDelay={400}
                buttonText="Let's Talk About Your Project"
              />
            )}
          </div>
        )}

        {primaryVideo && (
          <div className="w-full sm:h-[30vh] md:h-[50vh] xl:h-[900px] rounded-[36px] flex justify-center items-center overflow-hidden">
            <VideoPlayer
              additionalStyling={"w-full h-full object-cover"}
              src={primaryVideo}
            />
            {/* <video
              src={primaryVideo}
              autoPlay
              muted
              loop
              preload="auto"
              className="w-full h-full object-cover"
            ></video> */}
          </div>
        )}
        {addSection === "Pricing" && <PricingCards />}
        {addSection === "Contact-Form" && (
          <ContactForm
            setIsSubmitted={setIsSubmitted}
            setIsSubmitting={setIsSubmitting}
            setIsError={setIsError}
          />
        )}
        {addSection === "NotFound" && <NotFoundSection />}
      </div>
    </div>
  );
};

export default PrimaryHero;
