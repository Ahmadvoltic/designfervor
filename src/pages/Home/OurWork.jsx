import { OurWork1, OurWork2, OurWork3, OurworkBgStar } from "@/assets/images";
import ArrowCircle from "@/components/Buttons/ArrowCircle";
import SectionHeader from "@/components/SectionHeader";
import Question from "@/components/Texts/Question";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const services = [
  {
    id: 1,
    title: "Logo Design & Branding",
    image: OurWork2,
    projectsCount: "1,000+",
    position: "left",
  },
  {
    id: 2,
    title: "Web Design",
    image: OurWork1,
    projectsCount: "1,000+",
    position: "right",
  },
  {
    id: 3,
    title: "Graphic Design",
    image: OurWork3,
    projectsCount: "1,000+",
    position: "left",
  },
  {
    id: 4,
    title: "Animations",
    video: "/videos/AnimationWorkVideo.mp4",
    projectsCount: "1,000+",
    position: "right",
  },
];

const OurWork = () => {
  return (
    <div className="relative w-full py-[100px]">
      <div className="absolute top-0 right-0 z-0 ">
        <Image
          src={OurworkBgStar || "this is background image"}
          alt="background image"
          width={200}
          height={200}
        />
      </div>

      <div className="container mx-auto z-50">
        <SectionHeader
          title="Our Work"
          desc="Explore Our Projects Across Various Design Categories"
          titleColor="text-black"
          descColor="black"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl mx-auto p-4">
          {services.map((service) => (
            <div key={service.id}  className={`grid gap-5 self-start ${service.id % 2 === 0 ? 'mt-[100px]' : ''}`}>
              <div>
                {service.image ? (
                  <Image src={service.image} alt="this is Our work Image"   className="rounded-4xl" />
                ) : (
                  <video
                    src={service.video}
                    autoPlay
                    muted
                    loop
                    className="w-full rounded-4xl h-full object-cover"
                  ></video>
                )}
              </div>

              <div className="flex  justify-between items-center">


              <div className="grid gap-3">
                <Question text={service.title}/>

                <p className="bg-primary w-[261px] font-semibold rounded-[10px] p-2 grid gap-[10px]">

                  {service.projectsCount} Projects Completed

                </p>
              </div>
              <div>
                <ArrowCircle/>

              </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWork;
