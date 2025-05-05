import { SmallStarIcon } from "@/assets/icons";
import { TextBg } from "@/assets/images";
import Image from "next/image";
import React from "react";

const MainHero = () => {
  return (
    <div className="w-full min-h-screen relative flex items-center justify-center py-20">
      {/* Background Video - Fixed autoplay and sizing */}
      <div className="absolute -z-20 top-0 left-0 w-full h-full object-cover">
        <video 
          src="/videos/MainVideo.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full blur-sm object-cover"
        ></video>
      </div>
      <div className="w-full h-full absolute top-0 left-0 -z-10 bg-[radial-gradient(33.77%_79.25%_at_50%_0%,rgba(255,255,255,0)_0%,rgba(255,255,255,0.9)_100%)] backdrop-blur-[10px]" />

      <div className="container mx-auto relative z-10 px-4 flex flex-col items-center">
      <div className="absolute top-16 right-[10%] rotate-12 z-10">
        <SmallStarIcon width="50" height="50" fill="#CCFF00" />
      </div>
        {/* Top badge - Centered */}
        <div className="py-[10px] px-6 bg-secondary text-white text-center text-sm font-medium uppercase tracking-wider montserrat rounded-[12px] w-fit mx-auto mb-8">
          Crafting Experiences that inspire
        </div>
        
        {/* Main headline */}
        <div className=" text-[60px] md:text-[100px] lg:text-[132px] font-[600] leading-[132px] text-center">
          <h1 className="  leading-[0.9] tracking-tight text-black">
            Elevate Your
          </h1>
          
          <div className="flex items-center justify-center">
            <h1 className=" tracking-tight text-black">
              Brand
            </h1>
            
            {/* Star circle - Properly aligned */}
            <div className="relative mx-6">
              <div className="w-[90px] h-[90px] rounded-full border-2 border-primary p-1">
                <div className="bg-secondary w-full h-full rounded-full flex items-center justify-center">
                  <SmallStarIcon width="40" height="40" fill="#CCFF00" />
                </div>
              </div>
            </div>
            
            <h1 className="  tracking-tight text-black">
              With our
            </h1>
          </div>
          
          <div className="flex items-center justify-center">
            {/* Creative with background - Fixed overflow */}
            <div className="relative">
              <div className="relative px-15 w-[604px] h-[128px] rounded-full overflow-hidden">
                <Image
                  src={TextBg}
                  alt="background text image"
                  fill
                  className="object-cover"
                />
                <div className="absolute  inset-0 flex items-center justify-center">
                  <span className="text-white  text-[100px]  leading-[1.1]">Creative</span>
                </div>
              </div>
            </div>
            
          
            <h1 className="  tracking-tight text-black ml-6">
              Magic
            </h1>
          </div>
        </div>
      </div>
      
      <div className="z-[50] absolute bottom-[46px]  right-[48px] bg-[#EFE9FD] h-[52px] w-[28px] rounded-full flex items-start justify-center pt-2">
          <span className="w-[14px] h-[14px] rounded-full bg-secondary block"></span>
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
