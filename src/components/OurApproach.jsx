import { MainBackground } from "@/assets/images";
import Image from "next/image";
import React from "react";
import SectionHeader from "./SectionHeader";
import Description from "./Texts/Description";

const OurApproach = () => {

  const ApproachPoints = [
    {
      heading:"Strategic Design Planning",
      desc:"Innovative designs must align with user expectations to ensure satisfaction and usability."
    },
    {
      heading:"Collaborative Team Efforts",
      desc:"Our design approach is a team effort, ensuring that your needs are met and results are achieved."
    },
    {
      heading:"Visual Flow and Structure",
      desc:"Creative designs should balance originality with user expectations for optimal results."
    },
    {
      heading:"User Testing Insights",
      desc:"Effective design requires meeting user expectations to foster satisfaction and long-term loyalty."
    },
  ]

  return (
    <div className="w-full h-auto px-5 overflow-hidden">
      <div className="w-full h-auto rounded-[36px] p-5 sm:p-12 relative overflow-hidden">
        <Image
          width={1440}
          height={1440}
          alt="DarkBackground"
          className="w-full h-full object-cover absolute top-0 left-0 -z-10"
          src={MainBackground}
            priority={true} // Set to true only for above-the-fold images
 
        />
        <div className="container mx-auto h-auto flex flex-col gap-12">
          <SectionHeader title="OUR APPROACH" titleColor="text-white" desc="Explore Our Latest Design Projects and Creative Solutions" descColor="text-white" />
          <div className="w-full h-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {
              ApproachPoints.map((v,i)=>{
                return(
                  <div key={i} className={`w-full h-auto flex flex-col gap-6`}>
                    <p data-aos="fade-up" data-aos-delay="400" className={`font-medium text-2xl text-white`}>{v.heading}</p>
                    <Description dataAos={`fade-up`} dataAosDelay={500} textColor="text-white" text={v.desc} />
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurApproach;
