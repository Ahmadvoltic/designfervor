"use client";
import React from "react";
import { useParams } from "next/navigation";

import {
  Graphics_Image,
  Motion_Image,
  Portfolio3,
  UIUX_Image,
} from "@/assets/images";
import { AnimationPortfolios, GraphicsPortfolios, MotionPortfolios, UIUXPortfolios, WebPortfolios } from "@/components/PortfolioArray";
import dynamic from "next/dynamic";


const PrimaryHero = dynamic(()=>import('@/components/PrimaryHero'),{ssr:true})
const ImageWithText = dynamic(()=>import('@/components/ImageWithText'),{ssr:true})
const OurApproach = dynamic(()=>import('@/components/OurApproach'),{ssr:true})
const OurPortfolio = dynamic(()=>import('@/components/OurPortfolio'),{ssr:true})
const GlobalSection = dynamic(()=>import('@/components/GlobalSection'),{ssr:true})


let Details = "";

const SpecificService = () => {
  const params = useParams();
  const { genericPage } = params;

  switch (genericPage) {
    case "ui-ux-design":
      Details = {
        primarySection: {
          title: "UiUX Design",
          desc: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
          videoSrc: "/videos/UIUX_Video.mp4",
        },
        portfolios:UIUXPortfolios,
        imageWithTextSection: {
          title: "Develop Your Business",
          desc: "We focus on creating seamless and intuitive user experiences that help businesses grow. Our approach blends innovative website development with data-driven strategies, ensuring your digital presence delivers both beauty and functionality. We work closely with you to enhance user satisfaction, streamline interactions, and build a scalable system that supports long-term success. By understanding your goals, we craft designs that adapt and evolve with your business needs. Our goal is to deliver solutions that not only meet but exceed user expectations.",
          projects: "999",
          customers: "753",
          success: "100",
          imageSrc: UIUX_Image,
        },
      };
      break;
      case "graphics-design":
        Details = {
          primarySection: {
            title: "Graphic Design",
            desc: "We design visually striking graphics that align with your brand, creating memorable impressions and fostering deeper connections with your audience",
            videoSrc: "/videos/Graphic_Video2.mp4",
          },
          portfolios:GraphicsPortfolios,
          imageWithTextSection: {
            title: "Develop Your Business",
          desc: "We focus on creating seamless and intuitive user experiences that help businesses grow. Our approach blends innovative website development with data-driven strategies, ensuring your digital presence delivers both beauty and functionality. We work closely with you to enhance user satisfaction, streamline interactions, and build a scalable system that supports long-term success. By understanding your goals, we craft designs that adapt and evolve with your business needs. Our goal is to deliver solutions that not only meet but exceed user expectations.",
          projects: "999",
          customers: "753",
          success: "100",
          imageSrc: Graphics_Image,
        },
      };
      break;
      case "web-design":
        Details = {
          primarySection: {
            title: "Web Design",
          desc: "We develop responsive, user-friendly websites that align with your brand’s goals, ensuring both beauty and functionality for an exceptional online presence.",
          videoSrc: "/videos/Web_Video2.mp4",
        },
        portfolios:WebPortfolios,
        imageWithTextSection: {
          title: "Develop Your Business",
          desc: "We create visually striking and effective designs that speak to your audience and amplify your brand. From logos to promotional materials, we ensure every design captures attention, communicates your message, and leaves a lasting impression. Our team combines creativity with strategic thinking to deliver designs that engage and drive measurable results across all platforms. Whether you're building a brand or refreshing your visual identity, we craft designs that make a lasting impact and help achieve your business goals.",
          projects: "999",
          customers: "753",
          success: "100",
          imageSrc: Portfolio3,
        },
      };
      break;
      case "motion-graphic":
        Details = {
          primarySection: {
            title: "Motion Graphic",
            desc: "We craft dynamic motion graphics that bring your story to life, delivering captivating visuals that capture attention and engage your audience.",
            videoSrc: "/videos/Motion_Video.mp4",
          },
          portfolios:MotionPortfolios,
          imageWithTextSection: {
            title: "Develop Your Business",
            desc: "We craft dynamic and engaging motion graphics that bring your ideas to life and captivate your audience. Whether for advertisements, social media, or promotional content, our animations effectively communicate your message and make a strong visual impact. Our creative team combines compelling storytelling with stunning visuals to create animations that enhance user engagement and drive meaningful results. We help your brand stand out by adding an extra layer of creativity that leaves a lasting impression.",
            projects: "999",
            customers: "753",
            success: "100",
            imageSrc: Motion_Image,
          },
        };
        break;
        case "3d-animation":
      Details = {
        primarySection: {
          title: "3D ANIMATION",
          desc: "We create realistic, imaginative 3D animations for product visualization, promotions, and immersive experiences, enhancing your brand’s visual storytelling.",
          videoSrc: "/videos/Animation_Video.mp4",
        },
        portfolios:AnimationPortfolios,
        imageWithTextSection: {
          title: "Develop Your Business",
          desc: "We create realistic, immersive 3D animations that bring your concepts and products to life. Whether it’s for product visualization, promotional videos, or interactive experiences, our 3D animations captivate audiences and showcase your ideas in stunning detail. Our expert team uses the latest technology to produce lifelike animations that help your brand stand out and leave a lasting impression. With creativity and precision, we turn your vision into captivating, high-quality animations that elevate your brand.",
          projects: "999",
          customers: "753",
          success: "100",
          imageSrc: Portfolio3,
        },
      };
      break;

    default:
      Details = {
        title: "No Service Available!",
        headingTitle: "",
        headingDescription: "",
        serviceBenefits: [{ title: "", description: "" }],
      };
      break;
  }

  return (
    <div className="w-full h-auto">
      <PrimaryHero
        primaryText={Details?.primarySection?.title}
        primaryDesc={Details?.primarySection?.desc}
        primaryVideo={Details?.primarySection?.videoSrc}
      />
      <ImageWithText
        sectionTitle={Details?.imageWithTextSection?.title}
        sectionDesc={Details?.imageWithTextSection?.desc}
        projects={Details?.imageWithTextSection?.projects}
        customers={Details?.imageWithTextSection?.customers}
        successRate={Details?.imageWithTextSection?.success}
        sectionImage={Details?.imageWithTextSection?.imageSrc}
      />
      <OurApproach />
      <OurPortfolio servicesPortfolios={Details?.portfolios} />
      <GlobalSection />
    </div>
  );
};

export default SpecificService;
