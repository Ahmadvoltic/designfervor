import {
  EnterprisePlan1,
  PlanPhoneIcon,
  ProPlan1,
  StarterPlan1,
  TickIcon,
} from "@/assets/icons";
import {
  EnterprisePlan,
  PlanIcon,
  ProPlan,
  StarterPlan,
} from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import Description from "@/components/Texts/Description";
import Note from "@/components/Texts/Note";
import SubTitle from "@/components/Texts/SubTitle";
import Image from "next/image";
import React from "react";

const PricingCards = () => {
  const Plans = [
    {
      title: "STARTER",
      subTitle: "Brand Starter",
      price: "1500",
      action: "buy",
      image: <StarterPlan1 />,
      features: [
        "Web Design (upto 5 pages)",
        "Basic Branding & Logo",
        "1 Graphic Design pack",
        "1 Short Animation (5–10 sec)",
      ],
    },
    {
      title: "PRO",
      subTitle: "Website Package (Most Popular)",
      price: "3500+",
      action: "buy",
      image: <ProPlan1 />,
      features: [
        "Web Design (upto 5 pages)",
        "Mobile App UI/UX (up to 10 screens)",
        "Advanced Branding",
        "2 Graphic Design Packs",
        " 1 Motion 3D Visual",
      ],
    },
    {
      title: "ENTERPRISE",
      subTitle: "Brand + Website",
      price: "6500+",
      action: "contact",
      image: <EnterprisePlan1 />,
      features: [
        "Custom Web & Mobile Design",
        "Full Branding System",
        "Unlimited Graphics",
        "Full Animation Suite",
        "Complex Motion 3D Projects",
        "Brand Strategy Workshop",
      ],
    },
  ];

  return (
    <div className="container mx-auto h-auto flex flex-col xl:flex-row justify-center gap-12">
      {Plans.map((v, i) => {
        return (
          <div
            data-aos="fade-up"
            data-aos-delay={700 + i * 200}
            key={i}
            className={`w-full  rounded-3xl p-6 flex flex-col gap-12 border border-solid relative overflow-hidden border-[#FFFFFF1A]`}
            // style={{
            //   borderImageSource:
            //     "radial-gradient(37.9% 100% at 50.09% 0%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.1) 100%)",
            //   borderImageSlice: 1,
            // }}
          >
            {/* <Image
              width={500}
              height={1100}
              alt={v.title}
              className="w-full h-full object-cover absolute top-0 right-0 -z-10"
              src={v.image}
            /> */}
            <div className="w-full h-full object-cover absolute top-0 right-0 -z-10">
              {v.image}
            </div>
            <div className="w-full h-auto flex justify-between gap-2.5">
              <div className="w-full h-auto flex flex-col gap-7 xl:gap-12">
                <Image
                  width={200}
                  height={200}
                  alt={v.title}
                  className="size-10 sm:size-[60px] object-contain"
                  objectFit="cover"
                  src={PlanIcon}
                  priority={false}
                  loading="lazy"
                  onLoad={()=>{<ButterflyLoader/>}}
                />
                <div className="w-full h-auto flex flex-col gap-2 sm:gap-5">
                  <SubTitle
                    textColor="text-white"
                    textSize="[28px]"
                    text={v.title}
                  />
                  <Description textColor="text-white" text={v.subTitle} />
                </div>

                <div className="w-full h-auto flex justify-start items-end">
                  <p className="font-medium text-3xl sm:text-[44px] leading-[9px] sm:leading-5 text-white">
                    ${v.price}
                  </p>
                  <p className="font-normal Poppins text-sm sm:text-xl text-white leading-0">
                    /month
                  </p>
                </div>
              </div>
              <div className="w-full h-auto hidden md:flex xl:hidden justify-end">
                <ul className="w-fit h-auto flex flex-col gap-5">
                  {v.features.map((vs, is) => {
                    return (
                      <li
                        key={is}
                        className="w-full h-auto flex justify-start items-center gap-4"
                      >
                        <TickIcon />
                        <Note text={vs} additionalStyling={`Poppins`} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <button className="w-full h-11 sm:h-[52px] rounded-full bg-primary flex justify-center items-center gap-2.5">
              {v.action === "buy" ? (
                <>
                  <p className="font-medium text-sm sm:text-base text-black Poppins">
                    Choose this plan
                  </p>
                </>
              ) : (
                <>
                  <PlanPhoneIcon />
                  <p className="font-medium text-base text-black Poppins">
                    Book a call
                  </p>
                </>
              )}
            </button>

            <ul className="w-full h-auto flex md:hidden xl:flex flex-col gap-3 sm:gap-5">
              {v.features.map((vs, is) => {
                return (
                  <li
                    key={is}
                    className="w-full h-auto flex justify-start items-center gap-4"
                  >
                    <TickIcon />
                    <Note text={vs} additionalStyling={`Poppins`} />
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default PricingCards;
