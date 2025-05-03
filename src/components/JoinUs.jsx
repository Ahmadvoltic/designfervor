import React from "react";
import SecondaryText from "./Texts/SecondaryText";
import Description from "./Texts/Description";
import PrimaryButton from "./Buttons/PrimaryButton";

const JoinUs = () => {
  const JoinUs_Video = "/videos/JoinUs_Video.mp4";
  return (
    <div className="w-full h-[424px] overflow-hidden px-50 py-25 relative">
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover -z-20"
        src={JoinUs_Video}
      ></video>
      <div className="w-full h-full bg-[#FFFFFF66] backdrop-blur-[10px] absolute top-0 left-0 -z-10" />
      <div className="container mx-auto h-full flex flex-col justify-center items-center gap-10">
        <SecondaryText text="Join Us in Changing the World" />
        <Description text="Unleash the Full Potential of Your Brand with Creative, High-Impact Designs Tailored to Drive Results and Stand Out in Your Industry" />
        <PrimaryButton buttonText="Let's Talk About Your Project" />
      </div>
    </div>
  );
};

export default JoinUs;
