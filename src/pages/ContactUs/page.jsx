"use client";
import GlobalSection from "@/components/GlobalSection";
import Model from "@/components/Model/Model";
import PrimaryHero from "@/components/PrimaryHero";
import React, { useEffect, useState } from "react";

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);
  const [popup, setPopup] = useState(false);
  useEffect(() => {
    if (isSubmitted || isSubmitting) {
      setPopup(true);
      if (isSubmitted === true && isSubmitting === false) {
        setTimeout(() => {
          setPopup(false);
        }, 2500);
      }
    } else {
      if (isError) {
        setPopup(true);
        setTimeout(() => {
          setPopup(false);
        }, 2500);
      } else {
        setPopup(false);
      }
    }
  }, [isSubmitted, isSubmitting]);

  return (
    <div className="w-full h-auto overflow-hidden">
      <PrimaryHero
        primaryText="CONTACT US"
        primaryDesc="We’re here to help! Whether you have questions, need support, or want to collaborate, don’t hesitate to reach out. Our team is ready to assist and provide the solutions you need."
        addSection="Contact-Form"
        needButton={false}
        setIsSubmitting={setIsSubmitting}
        setIsSubmitted={setIsSubmitted}
        setIsError={setIsError}
      />
      <GlobalSection />
      <Model showModel={popup} setShowModel={setPopup} isPopup={true}>
        {isSubmitting && !isSubmitted && (
          <div className="w-full h-[130px] rounded-2xl bg-white relative">
            <div className="size-[130px] rounded-full flex justify-center items-center -translate-y-[60px] translate-x-[142%]">
              <svg class="tingleplane" viewBox="0 0 139 139">
                <defs>
                  <linearGradient
                    id="a"
                    x1="147.152%"
                    x2="0%"
                    y1="-47.397%"
                    y2="100%"
                  >
                    <stop offset="0%" stop-color="#a6cf00" />
                    <stop offset="100%" stop-color="#FFFFFF" />
                  </linearGradient>
                </defs>
                <path
                  fill="#ccff00"
                  stroke="url(#a)"
                  stroke-width="2"
                  d="M171.1455 37.3577l-131.69 71.251a2.7136 2.7136 0 0 0-1.4535 2.5092 2.7138 2.7138 0 0 0 1.6436 2.3892l22.4823 8.4671a5.2937 5.2937 0 0 1 2.9597 2.7138l17.4183 35.9715c.3259 1.5876 3.2583 2.0083 3.299.3935l-2.7152-29.7026c.157-2.2004.997-4.297 2.403-5.9975L153.795 58.471a1.6162 1.6162 0 0 1 1.4798-.4207c.526.1172.9531.4993 1.1277 1.0088a1.5462 1.5462 0 0 1-.2724 1.488l-58.8803 71.9973a13.1443 13.1443 0 0 0-2.308 5.9297l-3.5298 25.659c.2986 2.239 2.05 3.0938 3.462 1.0855l12.6802-14.926c.8703-1.1836 2.525-1.4602 3.7334-.624l32.6917 23.8136a2.635 2.635 0 0 0 2.5231.3387 2.6328 2.6328 0 0 0 1.6313-1.9534l26.8131-131.6197a2.713 2.713 0 0 0-1.004-2.6831 2.7164 2.7164 0 0 0-2.8516-.2886l.0543.0815z"
                  transform="translate(-37 -36)"
                />
              </svg>
            </div>
            <p className="text-3xl Poppins font-medium text-center absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
              Submitting Your Form!
            </p>
          </div>
        )}
        {isSubmitted && !isSubmitting && (
          <div className="w-full h-[130px] rounded-2xl bg-white relative">
            <div className="size-[130px] rounded-full flex justify-center items-center -translate-y-[60px] translate-x-[142%]">
              <div class="main-container">
                <div class="check-container">
                  <div class="check-background">
                    <svg
                      viewBox="0 0 65 51"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 25L27.3077 44L58.5 7"
                        stroke="white"
                        stroke-width="13"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div class="check-shadow"></div>
                </div>
              </div>
            </div>
            <p className="text-3xl Poppins font-medium text-center absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
              Form Submitted Successfully!
            </p>
          </div>
        )}
        {(isError && !isSubmitting) && (
          <div className="w-full h-[130px] rounded-2xl bg-white relative">
            <div className="size-[130px] rounded-full flex justify-center items-center -translate-y-[60px] translate-x-[142%]">
              <div class="main-container">
                <div class="check-container">
                  <div class="check-background-error">
                    <p
                      data-aos="fade-up"
                      data-aos-delay="900"
                      className="font-bold text-white Poppins text-7xl"
                    >
                      !
                    </p>
                  </div>
                  <div class="check-shadow-error"></div>
                </div>
              </div>
            </div>
            <p className="text-3xl Poppins font-medium text-center absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
              Something went wrong!
            </p>
          </div>
        )}
      </Model>
    </div>
  );
};

export default ContactUs;
