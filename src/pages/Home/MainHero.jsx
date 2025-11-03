"use client";

import { SmallStarIcon } from "@/assets/icons";
import { TextBg, Thumbnail2 } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useState } from "react";

const VideoPlayer = dynamic(
  () => import("@/components/VideoPlayer/VideoPlayer"),
  {
    ssr: false,
  }
);

const MainHero = () => {
  const [scrollButton, setScrollButton] = useState(false);

  const scrollToFooter = () => {
    const footerElement = document.getElementById("footerSection");
    setScrollButton(true);
    setTimeout(() => {
      setScrollButton(false);
    }, 2000);
    if (footerElement) {
      setTimeout(() => {
        footerElement.scrollIntoView({
          behavior: "smooth",
        });
      }, 300);
    }
  };
  return (
    <div
      id="MainHeroSection"
      className="w-full md:min-h-screen relative flex items-center justify-center py-20 overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute -z-20 top-0 left-0 w-full h-full">
        {/* <VideoPlayer
          additionalStyling={"w-full h-full blur-sm object-cover"}
          src="/videos/MainVideo.mp4"
        /> */}
        {/* <video 
          src="/videos/MainVideo.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full blur-sm object-cover"
        ></video> */}
      </div>
      <div className="absolute -z-22 top-0 left-0 w-full h-full">
        <Image
          src={Thumbnail2}
          alt="this is background image of hero section"
          objectFit="cover"
          priority={true}
        />
      </div>

      {/* Gradient overlay */}
      <div className="w-full h-full absolute top-0 left-0 -z-10 bg-[radial-gradient(33.77%_79.25%_at_50%_0%,rgba(255,255,255,0)_0%,rgba(255,255,255,0.9)_100%)] backdrop-blur-[10px]" />

      <div
        data-aos="zoom-out"
        data-aos-delay="500"
        className="w-full 2xl:container mx-auto relative z-10 px-4 flex flex-col items-center overlayZAni"
      >
        {/* Decorative star - responsive positioning */}
        <div className="absolute top-[15%]  right-[0%] md:right-[8%] lg:right-[10%] rotate-12 z-10">
          <SmallStarIcon width="50" height="50" fill="#CCFF00" />
        </div>

        {/* Top badge */}
        <div
          data-aos="fade-out"
          data-aos-delay="1600"
          className="py-2 px-2 md:py-[10px] md:px-6 bg-secondary text-white text-center text-xs md:text-sm font-medium uppercase tracking-wider montserrat rounded-[12px] w-fit mx-auto mb-4 md:mb-0"
        >
          Crafting Experiences that inspire
        </div>

        {/* Main headline - responsive text sizes */}
        <div className="text-[36px] sm:text-[45px] md:text-[70px] lg:text-[100px] xl:text-[144px] font-[600] leading-none md:leading-[1.1] lg:leading-[132px] text-center flex flex-col md:gap-4 xl:gap-6">
          <h1
            data-aos="fade-right"
            data-aos-delay="800"
            className="leading-[0.9] tracking-tight text-black"
          >
            Elevate Your
          </h1>

          <div className="flex items-center justify-center flex-wrap mt-2 md:mt-0">
            <h1
              data-aos="fade-right"
              data-aos-delay="900"
              className="tracking-tight text-black"
            >
              Brand
            </h1>

            {/* Star circle - responsive sizing */}
            <div className="relative mx-2 md:mx-4 lg:mx-6 my-1 animate-[spin_8s_linear_infinite] md:my-0">
              <div
                data-aos="zoom-in"
                data-aos-delay="1000"
                className="w-[50px] h-[50px] md:w-[70px] md:h-[70px] lg:w-[90px] lg:h-[90px] rounded-full border-2 border-primary p-1"
              >
                <div className="bg-secondary w-full h-full rounded-full flex items-center justify-center">
                  <SmallStarIcon width="40" height="40" fill="#CCFF00" />
                </div>
              </div>
            </div>

            <h1
              data-aos="fade-right"
              data-aos-delay="1100"
              className="tracking-tight text-black"
            >
              With our
            </h1>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="1200"
            className="flex flex-col md:flex-row items-center justify-center mt-2 md:mt-0"
          >
            {/* "Creative" with background - responsive sizing */}
            <div className="relative my-3 md:my-0">
              <div className="relative px-4 w-[280px] h-[70px] sm:w-[350px] sm:h-[80px] md:w-[450px] md:h-[100px] lg:w-[550px] lg:h-[120px] xl:w-[604px] xl:h-[136px] rounded-full overflow-hidden">
                <Image
                  src={TextBg}
                  alt="background text image"
                  fill
                  className="object-cover heroImageAni"
                  priority={false}
                  loading="lazy"
                  onLoad={()=>{<ButterflyLoader/>}}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    data-aos="fade-down"
                    data-aos-delay="1600"
                    className="text-white text-[36px] sm:text-[45px] md:text-[60px] lg:text-[80px] xl:text-[100px] leading-[1.1]"
                  >
                    Creative
                  </span>
                </div>
              </div>
            </div>

            <h1
              data-aos="fade-right"
              data-aos-delay="1300"
              className="tracking-tight text-black md:ml-3 lg:ml-6"
            >
              Magic
            </h1>
          </div>
        </div>
      </div>

      {/* Scroll indicator - responsive positioning */}
      <div
        onClick={scrollToFooter}
        className={`z-[50] absolute bottom-[20px] md:bottom-[30px] lg:bottom-[46px] right-[20px] md:right-[30px] lg:right-[48px] bg-[#EFE9FD] h-[40px] md:h-[46px] lg:h-[52px] w-[22px] md:w-[25px] lg:w-[28px] rounded-full flex transition-all duration-300 ${
          scrollButton ? "pt-8" : "pt-2"
        } justify-center items-start`}
      >
        <span className="w-[10px] md:w-[12px] lg:w-[14px] h-[10px] md:h-[12px] lg:h-[14px] rounded-full bg-secondary block"></span>
      </div>
    </div>
  );
};

export default MainHero;

// import { SmallStarIcon } from "@/assets/icons";
// import { TextBg } from "@/assets/images";
// import Image from "next/image";
// import React from "react";

// const MainHero = () => {
//   return (
//     <div className="w-full min-h-screen relative flex items-center justify-center py-20">
//       {/* Background Video - Fixed autoplay and sizing */}
//       <div className="absolute -z-20 top-0 left-0 w-full h-full object-cover">
//         <video
//           src="/videos/MainVideo.mp4"
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="w-full h-full blur-sm object-cover"
//         ></video>
//       </div>
//       <div className="w-full h-full absolute top-0 left-0 -z-10 bg-[radial-gradient(33.77%_79.25%_at_50%_0%,rgba(255,255,255,0)_0%,rgba(255,255,255,0.9)_100%)] backdrop-blur-[10px]" />

//       <div className="container mx-auto relative z-10 px-4 flex flex-col items-center">
//       <div className="absolute top-16 right-[10%] rotate-12 z-10">
//         <SmallStarIcon width="50" height="50" fill="#CCFF00" />
//       </div>
//         {/* Top badge - Centered */}
//         <div className="py-[10px] px-6 bg-secondary text-white text-center text-sm font-medium uppercase tracking-wider montserrat rounded-[12px] w-fit mx-auto mb-8">
//           Crafting Experiences that inspire
//         </div>

//         {/* Main headline */}
//         <div className=" text-[60px] md:text-[100px] lg:text-[132px] font-[600] leading-[132px] text-center">
//           <h1 className="  leading-[0.9] tracking-tight text-black">
//             Elevate Your
//           </h1>

//           <div className="flex items-center justify-center">
//             <h1 className=" tracking-tight text-black">
//               Brand
//             </h1>

//             {/* Star circle - Properly aligned */}
//             <div className="relative mx-6">
//               <div className="w-[90px] h-[90px] rounded-full border-2 border-primary p-1">
//                 <div className="bg-secondary w-full h-full rounded-full flex items-center justify-center">
//                   <SmallStarIcon width="40" height="40" fill="#CCFF00" />
//                 </div>
//               </div>
//             </div>

//             <h1 className="  tracking-tight text-black">
//               With our
//             </h1>
//           </div>

//           <div className="flex items-center justify-center">
//             {/* Creative with background - Fixed overflow */}
//             <div className="relative">
//               <div className="relative px-15 w-[604px] h-[128px] rounded-full overflow-hidden">
//                 <Image
//                   src={TextBg}
//                   alt="background text image"
//                   fill
//                   className="object-cover"
//                 />
//                 <div className="absolute  inset-0 flex items-center justify-center">
//                   <span className="text-white  text-[100px]  leading-[1.1]">Creative</span>
//                 </div>
//               </div>
//             </div>

//             <h1 className="  tracking-tight text-black ml-6">
//               Magic
//             </h1>
//           </div>
//         </div>
//       </div>

//       <div className="z-[50] absolute bottom-[46px]  right-[48px] bg-[#EFE9FD] h-[52px] w-[28px] rounded-full flex items-start justify-center pt-2">
//           <span className="w-[14px] h-[14px] rounded-full bg-secondary block"></span>
//         </div>

//     </div>
//   );
// };

// export default MainHero;
// import { SmallStarIcon } from "@/assets/icons";
// import { TextBg } from "@/assets/images";
// import Image from "next/image";
// import React from "react";

// const MainHero = () => {
//   return (
//     <div className="w-full relative">
//       <div className="absolute inset-0 z-0">
//         <video src="/video/MainBgVideo.mp4"></video>
//       </div>

//       <div className="container mx-auto flex flex-col justify-center gap-6">
//         <div className="py-[10px] px-3 bg-secondary text-white montserrat rounded-[12px] max-w-[348px]">
//           Crafting Experiences that inspire
//         </div>
//         <div>
//           <p>Elevate Your Brand</p>
//           <div className="rounded-full w-[100px] h-[100px] border border-primary p-1">
//             <div className="bg-secondary w-full h-full rounded-full flex items-center justify-center">
//               <SmallStarIcon width="40" height="40" fill="#CCFF00" />
//             </div>
//             <p>With our</p>
//             <div className="relative rounded-full">

//               <Image
//               src={TextBg}
//               alt="this is background text image"
//               fill
//               className="absolute "
//               />

//               <p className="text-white">
//                 Creative
//               </p>

//             </div>
//             <p>Magic</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MainHero;
