'use client'
import { CompanyWhiteLogo, FooterBg } from "@/assets/images";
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

const socialMedia = [
  { icon: <Facebook className="w-6 h-6" />, href: "https://facebook.com" },
  { icon: <Linkdin className="w-6 h-6" />, href: "https://linkedin.com" },
  { icon: <Tweeter className="w-6 h-6" />, href: "https://twitter.com" },
];

const LinksName = [
  {
  linkName:'Pricing',
  Url :'#'
},
  {
  linkName:'About Us',
  Url :'#'
},
  {
  linkName:'Serices',
  Url :'#'
},
  {
  linkName:'Contact Us',
  Url :'#'
},
  {
  linkName:'Privacy Policy',
  Url :'#'
},
]

const scrollToFooter = () => {
  const footerElement = document.getElementById('MainHeroSection');
  
  if (footerElement) {
    footerElement.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }
};

const Footer = () => {
  return (
    <div id="footerSection" className=" relative w-full  py-20 px-12 grid gap-[100px] ">
      <div className="z-0 ">
        <Image
          src={FooterBg || "this is background image"}
          alt="background image"
          fill
          />
      </div>

      <div onClick={scrollToFooter} className="z-[50] absolute top-3 right-12 bg-[#CCFF001A] h-[52px] w-[28px] rounded-full flex items-start justify-center pt-2">
          <span className="w-[14px] h-[14px] rounded-full bg-primary block"></span>
        </div>
        <div className="container grid gap-[10px] mx-auto z-50">
          


      <div className="md:flex w-full grid gap-[10px] justify-between z-50">
        <div className="grid gap-8">
          <div className="rounded-[8px]  w-[257px]  bg-primary gap-[10px] py-[10px] px-3">
            <Note
              text="Lets Start your journey"
              textColor="text-black"
              additionalStyling=" montserrat"
              />
          </div>
          <p className="uppercase text-[30px]  md:text-[48px] leading-tight font-bold text-white">
            Partner with us to create <br />a{" "}
            <span className="bg-primary rounded-[12px] px-4 py-1 text-black">
              compelling
            </span>{" "}
            narrative <br />
            for your brand!
          </p>
        </div>

        <div className="flex flex-col justify-start gap-8 items-end">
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
            <Note text="+1 206 701 6598" additionalStyling="text-lg Poppins" />
          </div>
          <div className="flex gap-1 items-center">
            <AtTheRate />
            <Note
              text="Info@designtingle"
              additionalStyling="text-lg Poppins"
            />
          </div>

          <div className="flex   p-1 w-full max-w-[420px] rounded-full border border-primary overflow-hidden">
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
      <div className="z-50 lg:flex grid gap-[10px] py-[10px] justify-between items-center">
        <Image
          src={CompanyWhiteLogo || "this is company logo"}
          alt="this is company logo"
          width={150}
          height={46}
        />

        <div className="flex flex-col md:flex-row gap-5">
          {

            LinksName.map((v,i)=>(

              <Link className="text-white Poppins text-lg font-normal hover:text-primary " key={i} href={v.Url}>
                {v.linkName}
              
              </Link>
            ))
          }
        </div>

        <Note text="DesignTingle © 2025" additionalStyling="Poppins" />
       
      </div>

      </div>
    </div>
  );
};

export default Footer;
