'use client'
import { AboutUs1, AboutUs2, AboutUs3, MainBackground } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import Description from "@/components/Texts/Description";
import Image from "next/image";
import React from "react";

const OurAgency = () => {

    const AboutUsDivs = [AboutUs1, AboutUs2, AboutUs3]

  return (
    <div className="w-full h-auto py-5 sm:py-7 md:py-10 lg:py-12 xl:py-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 overflow-hidden">
      <div className="container mx-auto h-auto grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 lg:gap-12">
        <div data-aos="fade-right" data-aos-delay="200" className="hidden lg:block w-full h-auto rounded-[36px] py-12 px-6 overflow-hidden relative">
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
          <p data-aos="fade-up" data-aos-delay="550" className="font-semibold text-base leading-5 text-white uppercase">About Our Agency</p>
          <p data-aos="fade-up" data-aos-delay="650" className="font-medium text-[34px] text-white uppercase">Your trusted partner for business</p>
          <Description dataAos={`fade-up`} dataAosDelay={750} textColor="text-white" text="What sets us apart is our commitment to delivering a tailored business consultancy service. We leverage years of experience to offer creative solutions that are both practical and impactful. Our diverse expertise ensures we meet your business needs across various industries." />

        </div>
        {
            AboutUsDivs.map((v,i)=>{
                return(
                    <div data-aos={i === 0 ? "fade-left":i === 1 ? "fade-right":"fade-left"} data-aos-delay="200" key={i} className={`w-full ${i === 0 ? "flex-grow":"h-[400px]"} flex justify-center items-center overflow-hidden rounded-[36px]`}>
                        <Image
                            width={500}
                            height={400}
                            alt="About Us"
                            className="w-full h-full object-cover hover:scale-125 transition-all duration-300"
                            src={v}
                              priority={false}
  loading="lazy"
  onLoad={()=>{<ButterflyLoader/>}}
                        />
                    </div>
                )
            })
        }
        <div className="block lg:hidden w-full h-auto rounded-[36px] py-12 px-6 overflow-hidden relative">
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
          <p className="font-semibold text-base leading-5 text-white uppercase">About Our Agency</p>
          <p className="font-medium text-[34px] text-white uppercase">Your trusted partner for business</p>
          <Description textColor="text-white" text="What sets us apart is our commitment to delivering a tailored business consultancy service. We leverage years of experience to offer creative solutions that are both practical and impactful. Our diverse expertise ensures we meet your business needs across various industries." />

        </div>
      </div>
    </div>
  );
};

export default OurAgency;
