"use client";
import { Star } from "@/assets/icons";
import {
  GP1,
  GP2,
  GP3,
  LP1,
  LP2,
  LP3,
  LP4,
  LP5,
  LP6,
  LP7,
  LP8,
  OurWork1,
  OurWork2,
  OurWork3,
  OurworkBgStar,
  WP1,
  WP2,
  WP3,
  WP4,
  WP5,
  WP6,
} from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import ArrowCircle from "@/components/Buttons/ArrowCircle";
import Model from "@/components/Model/Model";
import SectionHeader from "@/components/SectionHeader";
import Question from "@/components/Texts/Question";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const VideoPlayer = dynamic(() => import('@/components/VideoPlayer/VideoPlayer'), {
  ssr: false
});

const services = [
  {
    id: 1,
    title: "Logo Design & Branding",
    image: OurWork2,
    projectsCount: "1,000+",
    position: "left",
    assets: [
      LP1,
      LP2,
      LP3,
      LP4,
      "/videos/logo_portfolios/1.mp4",
      LP5,
      LP6,
      LP7,
      LP8,
    ],
  },
  {
    id: 2,
    title: "Web Design",
    image: OurWork1,
    projectsCount: "1,000+",
    position: "right",
    assets: [
      "/videos/web_portfolios/2.mp4",
      WP1,
      WP2,
      WP3,
      "/videos/web_portfolios/4.mp4",
      WP5,
      WP4,
      WP6,
      "/videos/web_portfolios/3.mp4",
    ],
  },
  {
    id: 3,
    title: "Graphic Design",
    image: OurWork3,
    projectsCount: "1,000+",
    position: "left",
    firstVideo: "/videos/web_portfolios/2.mp4",
    lastVideo: "/videos/web_portfolios/3.mp4",
    assets: [
      "/videos/motion_portfolios/3.mp4",
      GP3,
      GP2,
      "/videos/graphic_portfolios/1.mp4",
      "/videos/motion_portfolios/1.mp4",
      "/videos/motion_portfolios/2.mp4",
      GP1,
      "/videos/motion_portfolios/4.mp4",
      "/videos/motion_portfolios/5.mp4",
    ],
  },
  {
    id: 4,
    title: "Animations",
    video: "/videos/AnimationWorkVideo2.mp4",
    projectsCount: "1,000+",
    position: "right",
    assets: [
      "/videos/animation_portfolios/1.mp4",
      "/videos/animation_portfolios/2.mp4",
      "/videos/animation_portfolios/3.mp4",
      "/videos/animation_portfolios/4.mp4",
      "/videos/AnimationWorkVideo2.mp4",
      "/videos/animation_portfolios/6.mp4",
      "/videos/animation_portfolios/7.mp4",
      "/videos/animation_portfolios/8.mp4",
      "/videos/animation_portfolios/9.mp4",
    ],
  },
];

function MediaRenderer({ src, className = "", ...props }) {
  const isVideo = typeof src === "string" && src.endsWith(".mp4");

  return isVideo ? (
    <>
    {console.log('enter the video section',src)}
    <VideoPlayer additionalStyling={`object-cover w-full h-full ${className}`}  src={src} />
    </>
    // <video
    //   src={src}
    //   autoPlay
    //   muted
    //   loop
    //   preload="auto"
    //   className={`object-cover w-full h-full ${className}`}
    //   {...props}
    // />
  ) : (
    <Image
      src={src}
      priority={false}
      loading="lazy"
      alt="Media"
      width={1000}
      height={1000}
      className={`object-cover w-full h-full ${className}`}
      onLoad={()=>{<ButterflyLoader/>}}
      {...props}
    />
  );
}

const OurWork = () => {
  const [viewDetail, setViewDetail] = useState(false);
  const [details, setDetails] = useState();
  const [nestedpopup, setnestedpopup] = useState(false);
  const [showasset,setshowasset] = useState()
  return (
    <div className="relative w-full  py-5 sm:py-7 md:py-10 lg:py-12 xl:py-25 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-20 2xl:px-0 overflow-hidden">
      <div className="absolute -top-10 -right-32 animate-[spin_8s_linear_infinite] -z-0 ">
        <Star />
      </div>

      <div className="container mx-auto z-50 flex flex-col gap-12 xl:px-5 2xl:px-0">
        <SectionHeader
          title="Our Work"
          desc="Explore Our Projects Across Various Design Categories"
          titleColor="text-black"
          descColor="black"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl mx-auto">
          {services.map((service, i) => (
            <div
              key={service.id}
              data-aos="zoom-out-up"
              data-aos-delay={i * 200}
              className={`grid gap-5 self-start ${
                service.id % 2 === 0 ? "md:mt-[100px]" : ""
              } cursor-pointer`}
              onClick={() => {
                setViewDetail(true);
                setDetails(service);
              }}
            >
              <div className="h-[360px] overflow-hidden">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt="this is Our work Image"
                    className="rounded-4xl w-full h-full object-cover"
                    priority={false}
                    loading="lazy"
                    onLoad={()=>{<ButterflyLoader/>}}
                  />
                ) : (
                  <VideoPlayer src={service.video} additionalStyling={"w-full rounded-4xl h-full object-cover"} />
                  // <video
                  //   src={service.video}
                  //   autoPlay
                  //   muted
                  //   loop
                  //   preload="auto"
                  //   className="w-full rounded-4xl h-full object-cover"
                  // ></video>
                )}
              </div>

              <div
                data-aos="fade-down"
                data-aos-delay={300 + i * 200}
                className="flex  justify-between items-center"
              >
                <div className="grid gap-3">
                  <Question text={service.title} />

                  <p className="bg-primary w-[261px] font-semibold rounded-[10px] p-2 grid gap-[10px]">
                    {service.projectsCount} Projects Completed
                  </p>
                </div>
                <div>
                  <ArrowCircle />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Model showModel={viewDetail} setShowModel={setViewDetail}>
        <div className="w-full h-auto flex flex-col gap-3">
          {/* First Row */}
          <div className="w-full h-[170px] flex justify-between items-center gap-3">
            <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[0]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-[60%] cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
              <MediaRenderer src={details?.assets[0]} />
            </div>

            <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[1]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-[20%] cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
              <MediaRenderer src={details?.assets[1]} />
            </div>
            <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[2]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-[20%] cursor-pointer  rounded-[20px] overflow-hidden flex justify-center items-center">
              <MediaRenderer src={details?.assets[2]} />
            </div>
          </div>
          {/* Middle Row */}
          <div className="w-full h-[412px] flex justify-between items-center gap-3">
            <div className="h-full w-[65%]  overflow-hidden flex justify-between gap-3 items-center">
              <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[3]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="w-full h-full cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
                <MediaRenderer src={details?.assets[3]} />
              </div>
              <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[4]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="w-full h-full cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
                <MediaRenderer src={details?.assets[4]} />
              </div>
            </div>
            <div className="h-full w-[35%] flex flex-col justify-between gap-3">
              <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[5]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-full cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
                <MediaRenderer src={details?.assets[5]} />
              </div>
              <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[6]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-full cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
                <MediaRenderer src={details?.assets[6]} />
              </div>
            </div>
          </div>
          {/* End Row */}
          <div className="w-full h-[170px] flex justify-between items-center gap-3">
            <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[7]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-[40%] cursor-pointer  rounded-[20px] overflow-hidden flex justify-center items-center">
              <MediaRenderer src={details?.assets[7]} />
            </div>
            <div onClick={()=>{
              setshowasset(<MediaRenderer src={details?.assets[8]} />)
              setnestedpopup(!nestedpopup)
              // setViewDetail(!viewDetail)

            }} className="h-full w-[60%] cursor-pointer rounded-[20px] overflow-hidden flex justify-center items-center">
              <MediaRenderer src={details?.assets[8]} />
            </div>
          </div>
        </div>
      </Model>
      <Model showModel={nestedpopup} setShowModel={setnestedpopup}>
        <div className="w-full h-full rounded-3xl overflow-hidden">
          {showasset}
        </div>
      </Model>
    </div>
  );
};

export default OurWork;
