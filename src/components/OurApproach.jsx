import { MainBackground } from "@/assets/images";
import Image from "next/image";
import React from "react";
import SectionHeader from "./SectionHeader";

const OurApproach = () => {
  return (
    <div className="w-full h-auto px-5 overflow-hidden">
      <div className="w-full h-auto rounded-[36px] p-12 relative overflow-hidden">
        <Image
          width={1440}
          height={1440}
          alt="DarkBackground"
          className="w-full h-full object-cover absolute top-0 left-0 -z-10"
          src={MainBackground}
        />
        <div className="container mx-auto h-auto flex flex-col gap-12">
          <SectionHeader />
        </div>
      </div>
    </div>
  );
};

export default OurApproach;
