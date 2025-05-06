import React from "react";
import { SmallStarIcon, Star } from "@/assets/Icons";

const messages = [
  " Cold Emailing",
  " Lead Scrapping",
  " Lead Verification",
  " Compaign Management",
  " Email Marketing",
  " Cold Emailing",
  " Lead Scrapping",
  " Lead Verification",
  " Compaign Management",
  " Email Marketing",
  " Lead Verification",
  " Compaign Management",
  " Email Marketing",
];

const Marquee = () => {
  return (
    <div className="w-full h-auto bg-secondary overflow-hidden">
      <div
       
        className="overflow-hidden whitespace-nowrap "
      >
        <div className="animate-marquee inline-block py-0 lg:py-2 xl:py-5">
          {messages.map((msg, index) => (
            <span
              key={index}
              className="inline-flex items-center font-bold justify-center mr-8 uppercase text-[44px] lg:text-[55px] lg:leading-[85px] text-white"
            >
              <span className="mr-3">
                <SmallStarIcon width="35" height="35"/>
                {/* <Star /> */}
              </span>
              {msg}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
