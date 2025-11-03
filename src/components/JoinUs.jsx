import React from "react";
import SecondaryText from "./Texts/SecondaryText";
import Description from "./Texts/Description";
import PrimaryButton from "./Buttons/PrimaryButton";

const JoinUs = () => {
  const JoinUs_Video = "/videos/JoinUs_Video.mp4";
  return (
    <div className="w-full h-[424px] overflow-hidden py-5 sm:py-7 md:py-10 lg:py-12 xl:py-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-50 relative">
      {/* <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
        preload="auto"
        src={JoinUs_Video}
      ></video> */}
      <div className="w-full h-full bg-[#FFFFFF66] backdrop-blur-[10px] absolute top-0 left-0 -z-10" />
      <div className="container mx-auto h-full flex flex-col justify-center items-center gap-4 lg:gap-10">
        <SecondaryText dataAos={`fade-up`} text="Join Us in Changing the World" additionalStyling={`leading-[60px] text-center`} />
        <Description dataAos={`fade-up`} dataAosDelay={300} text="Unleash the Full Potential of Your Brand with Creative, High-Impact Designs Tailored to Drive Results and Stand Out in Your Industry" additionalStyling={`text-center`} />
        <PrimaryButton dataAos={`fade-up`} dataAosDelay={400} buttonText="Let's Talk About Your Project" />
      </div>
    </div>
  );
};

export default JoinUs;
