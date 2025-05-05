"use client";
import React, { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // core Swiper
import { Navigation, Autoplay } from "swiper/modules";
import {
  MainBackground,
  Portfolio1,
  Portfolio2,
  Portfolio3,
  Portfolio4,
  Portfolio5,
  Portfolio6,
} from "@/assets/images";
import Image from "next/image";
import SubTitle from "./Texts/SubTitle";
import Description from "./Texts/Description";
import Model from "./Model/Model";

const OurPortfolio = () => {
  const swiperRef = useRef(null);

  const goNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const goPrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  const portfolios = [
    {
      id: "01",
      title: "MOBILE DESIGNS",
      subTitle: "Ui/Ux",
      imgSrc: Portfolio1,
    },
    {
      id: "02",
      title: "MOBILE DESIGNS",
      subTitle: "Graphic Design",
      imgSrc: Portfolio2,
    },
    {
      id: "03",
      title: "MOBILE DESIGNS",
      subTitle: "Motion Graphic",
      imgSrc: Portfolio3,
    },
    {
      id: "04",
      title: "MOBILE DESIGNS",
      subTitle: "Graphic Design",
      imgSrc: Portfolio4,
    },
    {
      id: "05",
      title: "MOBILE DESIGNS",
      subTitle: "Motion Graphic",
      imgSrc: Portfolio5,
    },
    {
      id: "06",
      title: "MOBILE DESIGNS",
      subTitle: "Web Design",
      imgSrc: Portfolio6,
    },
  ];

  const [viewDetail, setViewDetail] = useState(false);
  const [details, setDetails] = useState();

  return (
    <div
      className="w-full h-auto overflow-hidden pt-25 flex flex-col gap-12"
      id="ourPortfolio-section"
    >
      <div className="container mx-auto">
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
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          autoplay={{
            delay: 1500,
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
        >
          {portfolios.map((v, index) => (
            <SwiperSlide key={index}>
              <div
                className="w-full h-[594px] relative"
                onClick={() => {
                  setViewDetail(true);
                  setDetails(v);
                }}
              >
                <Image
                  width={1000}
                  height={594}
                  alt={v.title}
                  className="w-full h-full object-cover absolute top-0 left-0 -z-20"
                  src={v.imgSrc}
                />
                <div className="size-25 rounded-bl-4xl bg-[linear-gradient(90deg,_#E52D27_0%,_#B31217_100%)] absolute top-0 right-0 -z-10 flex justify-center items-center">
                  <p className="font-semibold text-[45px] text-white Poppins">
                    {v.id}
                  </p>
                </div>
                <div className="w-full h-auto p-4 absolute bottom-0 left-0">
                  <div className="w-full h-auto py-6 bg-[#11111199] backdrop-blur-[10px] flex flex-col gap-5 justify-center items-center rounded-[20px]">
                    <SubTitle
                      textSize="[28px]"
                      text={v.title}
                      textColor="text-white"
                    />
                    <div className="w-fit h-auto flex justify-center items-center gap-5">
                      <span className="w-[30px] border border-solid border-white" />
                      <Description textColor="text-white" text={v.subTitle} />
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
        <div className="w-full h-auto flex flex-col gap-3">
          <p className="text-3xl text-white font-medium">{details?.subTitle}</p>
          <div className="w-full h-[50vh] lg:h-[500px] flex bg-white/30 rounded-3xl justify-center items-center overflow-hidden">
            <Image
              src={details?.imgSrc}
              alt="Client Chart"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full flex-grow bg-white/30 rounded-3xl p-3">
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
