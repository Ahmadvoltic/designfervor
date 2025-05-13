"use client";
import React, { useMemo, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // core Swiper
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import SubTitle from "./Texts/SubTitle";
import Description from "./Texts/Description";
import Model from "./Model/Model";
import {
  GraphicsPortfolios,
  WebPortfolios,
  AnimationPortfolios,
  UIUXPortfolios,
  MotionPortfolios,
} from "./PortfolioArray";
import { Star } from "@/assets/icons";
import dynamic from "next/dynamic";
import ButterflyLoader from "./ButterflyLoader";

const VideoPlayer = dynamic(
  () => import("@/components/VideoPlayer/VideoPlayer"),
  {
    ssr: false,
  }
);

function shuffleArray(array) {
  const shuffled = [...array]; // make a copy to avoid mutating the original
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const OurPortfolio = ({ servicesPortfolios }) => {
  const swiperRef = useRef(null);

  const goNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const goPrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  const portfolios = [
    ...GraphicsPortfolios,
    ...WebPortfolios,
    ...AnimationPortfolios,
    ...UIUXPortfolios,
    ...MotionPortfolios,
  ];

  const [viewDetail, setViewDetail] = useState(false);
  const [details, setDetails] = useState();

  const randomized = useMemo(() => {
    return shuffleArray(portfolios);
  }, []);

  const PortfolioArray = servicesPortfolios || randomized;

  return (
    <div
      className="w-full h-auto overflow-hidden pt-25 flex flex-col gap-12 relative"
      id="ourPortfolio-section"
    >
      <div className="absolute top-10 -left-32 animate-[spin_8s_linear_infinite] -z-0 ">
        <Star />
      </div>
      <div className="px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 2xl:px-0 2xl:container 2xl:mx-auto">
        <SectionHeader
          title="OUR PORTFOLIO"
          titleColor="text-black"
          desc="Explore Our Latest Design Projects and Creative Solutions"
          descColor="text-black"
        />
      </div>
      <div
        data-aos="fade-left"
        className="ml-5 rounded-s-[36px] overflow-hidden"
      >
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={0}
          autoplay={{
            delay: 0,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1600: {
              slidesPerView: 4,
            },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop={true}
          speed={5000}
          freeMode={true}
          freeModeMomentum={false}
          allowTouchMove={true} // disable manual swiping if you want pure marquee
          className="my-marquee-slider"
        >
          {PortfolioArray.map((v, index) => (
            <SwiperSlide key={index}>
              <div
                className="w-full h-[594px] relative"
                onClick={() => {
                  setViewDetail(true);
                  setDetails(v);
                }}
              >
                {v.imgSrc && (
                  <Image
                    width={1000}
                    height={594}
                    alt={v.title}
                    className="w-full h-full object-cover absolute top-0 left-0 -z-20"
                    src={v.imgSrc}
                    priority={false}
                    onLoad={()=>{<ButterflyLoader/>}}
                  />
                )}
                {v.videoPath && (
                  // <VideoPlayer additionalStyling={"w-full h-full object-cover absolute top-0 left-0 -z-20"} srcj={v.videoPath}/>

                  <video
                    className="w-full h-full object-cover absolute top-0 left-0 -z-20"
                    autoPlay
                    muted
                    loop
                    preload="auto"
                    src={v.videoPath}
                  ></video>
                )}
                <div className="size-25 rounded-bl-4xl bg-[linear-gradient(90deg,_#E52D27_0%,_#B31217_100%)] absolute top-0 right-0 -z-10 flex justify-center items-center">
                  <p className="font-semibold text-[45px] text-white Poppins">
                    {index < 9 && "0"}
                    {index + 1}
                  </p>
                </div>
                <div className="w-full h-auto p-4 absolute bottom-0 left-0">
                  <div className="w-full h-auto py-6 bg-[#11111199] backdrop-blur-[10px] flex flex-col gap-5 justify-center items-center rounded-[20px]">
                    {/* <SubTitle
                      textSize="[28px]"
                      text={v.title}
                      textColor="text-white"
                    /> */}
                    <div className="w-fit h-auto flex justify-center items-center gap-5">
                      <span className="w-[30px] border border-solid border-white" />
                      {/* <Description textColor="text-white" text={v.subTitle} /> */}
                      <SubTitle
                        textSize="[28px]"
                        text={v.subTitle}
                        textColor="text-white"
                      />
                      <span className="w-[30px] border border-solid border-white" />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <Model showModel={viewDetail} setShowModel={setViewDetail}>
        <div className="w-full lg:h-[824px] flex flex-col gap-3">
          {/* <p className="text-3xl text-white font-medium">{details?.title}</p> */}
          <div className="w-full flex-grow flex bg-white/30 rounded-[20px] justify-center items-center overflow-hidden">
            {details?.imgSrc && (
              <Image
                src={details?.imgSrc}
                alt="Client Chart"
                className="w-full h-full object-cover"
                priority={false} 
                loading="lazy"
                onLoad={()=>{<ButterflyLoader/>}}
              />
            )}
            {details?.videoPath && (
              <VideoPlayer src={details?.videoPath} />
              // <video
              //   className="w-full h-full object-cover"
              //   autoPlay
              //   muted
              //   controls
              //   loop
              //   preload="auto"
              //   src={details?.videoPath}
              // ></video>
            )}
          </div>
          <div className="w-full h-auto bg-white/30 rounded-3xl p-3">
            <div className="w-fit mx-auto h-auto flex justify-center items-center gap-5">
              <span className="w-[30px] border border-solid border-white" />
              <Description textColor="text-white" text={details?.subTitle} />
              <span className="w-[30px] border border-solid border-white" />
            </div>
          </div>
        </div>
      </Model>
    </div>
  );
};

export default OurPortfolio;
