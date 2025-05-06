"use client";
import { CompanyWhiteLogo, FooterBg, MainBackground } from "@/assets/images";
import Image from "next/image";
import React from "react";
import Note from "./Texts/Note";
import {
  ArrowIcon,
  AtTheRate,
  Facebook,
  Linkdin,
  PhoneIcon,
  Tweeter,
} from "@/assets/icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const socialMedia = [
  { icon: <Facebook className="w-6 h-6" />, href: "https://facebook.com" },
  { icon: <Linkdin className="w-6 h-6" />, href: "https://linkedin.com" },
  { icon: <Tweeter className="w-6 h-6" />, href: "https://twitter.com" },
];

const LinksName = [
  {
    linkName: "Pricing",
    Url: "/pricing",
  },
  {
    linkName: "About Us",
    Url: "/about-us",
  },
  {
    linkName: "Services",
    Url: "/",
  },
  {
    linkName: "Contact Us",
    Url: "/contact-us",
  },
  {
    linkName: "Privacy Policy",
    Url: "/privacy-policy",
  },
];

const scrollToFooter = () => {
  const footerElement = document.getElementById("MainHeroSection");

  if (footerElement) {
    footerElement.scrollIntoView({
      behavior: "smooth",
    });
  }
};

const Footer = () => {
  const router = useRouter();
  const pathName = usePathname();

  const handleScrollToServices = (e) => {
    if (pathName === "/") {
      const section = document.getElementById("our-services");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push("/#our-services");
    }
  };
  return (
    <div
      id="footerSection"
      className="relative w-full py-5 sm:py-7 md:py-10 lg:py-12 xl:py-20 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-12 z-[100] grid gap-[100px] overflow-hidden"
    >
      <Image
        width={1440}
        height={1440}
        alt="DarkBackground"
        className="w-full h-full object-cover absolute top-0 left-0 -z-10"
        src={MainBackground}
      />
      <div
        onClick={scrollToFooter}
        className="z-[50] absolute top-3 right-12 bg-[#CCFF001A] h-[52px] w-[28px] rounded-full flex items-start justify-center pt-2"
      >
        <span className="w-[14px] h-[14px] rounded-full bg-primary block"></span>
      </div>
      <div className="w-full 2xl:container flex flex-col gap-10 lg:gap-25 mx-auto">
        <div className="flex flex-col xl:flex-row w-full gap-2.5 justify-between">
          <div data-aos="fade-right" className="grid gap-8">
            <div className="rounded-[8px] h-10 flex justify-center items-center w-[257px]  bg-primary gap-[10px] py-[10px] px-3">
              <Note
                text="Lets Start your journey"
                textColor="text-black"
                additionalStyling=" montserrat"
              />
            </div>
            <p className="uppercase text-[30px]  md:text-[48px] leading-tight font-medium text-white">
              <p>Partner with us to create</p>
              <p className="flex gap-4">
                a
                <p className="bg-primary h-[59px] flex justify-center items-center w-fit rounded-[12px] px-4 py-1 text-black">
                  compelling
                </p>
              </p>
              <p>narrative for your brand!</p>
            </p>
          </div>

          <div
            data-aos="fade-left"
            className="flex flex-col justify-start gap-8 items-start xl:items-end"
          >
            <div className="flex   justify-end gap-4">
              {socialMedia.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="bg-primary rounded-full size-12 flex items-center justify-center text-secondary hover:opacity-90 transition-opacity"
                  aria-label="Social Links"
                >
                  {item.icon}
                </Link>
              ))}
            </div>

            <div className="flex gap-1 items-center">
              <PhoneIcon />
              <Note
                text="+1 206 701 6598"
                additionalStyling="text-lg Poppins"
              />
            </div>
            <div className="flex gap-1 items-center">
              <AtTheRate />
              <Note
                text="Info@designtingle"
                additionalStyling="text-lg Poppins"
              />
            </div>

            <div className="flex p-1 w-full max-h-[56px] max-w-[420px] rounded-full border border-primary overflow-hidden">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="bg-transparent placeholder:text-primary text-primary px-5 py-3 w-full outline-none"
              />
              <button className="bg-primary text-black text-[16px] cursor-pointer  px-5  font-medium rounded-full flex gap-1 Poppins items-center">
                SUBSCRIBE <ArrowIcon height="16" width="16" fill="#000000" />
              </button>
            </div>
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-offset="0"
          className="flex flex-col lg:flex-row gap-5 lg:gap-2.5 justify-between items-center"
        >
          <Image
            src={CompanyWhiteLogo || "this is company logo"}
            alt="this is company logo"
            width={150}
            height={46}
          />

          <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-5">
            {LinksName.map((v, i) => {
              const isServices = v.linkName === "Services";
              return isServices ? (
                <p
                  className="text-white cursor-pointer Poppins text-lg font-normal hover:text-primary "
                  key={i}
                  onClick={() => {
                    handleScrollToServices();
                  }}
                >
                  {v.linkName}
                </p>
              ) : (
                <Link
                  className="text-white Poppins text-lg font-normal hover:text-primary "
                  key={i}
                  href={v.Url}
                >
                  {v.linkName}
                </Link>
              );
            })}
          </div>

          <Note text="DesignTingle © 2025" additionalStyling="Poppins" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
