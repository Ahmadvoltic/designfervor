import React from "react";
import { SmallStarIcon, Star } from "@/assets/Icons";

const messages = [
  " Industry Experience",
  " 24/7 avialability",
  " Ui\UX Design",
  " Graphic Design",
  " Web design",
  " motion Graphic",
  " 3D Animation",
  " Industry Experience",
  " 24/7 avialability",
  " Ui\UX Design",
  " Graphic Design",
  " Web design",
  " motion Graphic",
  " 3D Animation",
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
