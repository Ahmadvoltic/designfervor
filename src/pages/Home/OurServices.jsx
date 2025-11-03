"use client";
import { ArrowIcon } from "@/assets/icons";
import { FooterBg } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import SectionHeader from "@/components/SectionHeader";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";

const VideoPlayer = dynamic(() => import('@/components/VideoPlayer/VideoPlayer'), {
  ssr: false
});

const services = [
  {
    title: "UI/UX DESIGN",
    des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction.",
    Url: "/services/ui-ux-design",
    videoUrl: "/videos/UIUX_Video.mp4",
  },
  {
    title: "GRAPHIC DESIGN",
    des: "Professional graphic design services that communicate your brand message with compelling visuals and creative elements.",
    Url: "/services/graphics-design",
    videoUrl: "/videos/Graphic_Video2.mp4",
  },
  {
    title: "WEB DESIGN",
    des: "Custom website development that combines stunning aesthetics with powerful functionality for optimal user experience.",
    Url: "/services/web-design",
    videoUrl: "/videos/Web_Video2.mp4",
  },
  {
    title: "MOTION GRAPHIC",
    des: "Dynamic motion graphics that bring your ideas to life with fluid animation and engaging visual storytelling.",
    Url: "/services/motion-graphic",
    videoUrl: "/videos/Motion_Video.mp4",
  },
  {
    title: "3D ANIMATION",
    des: "Immersive 3D animations that create depth and dimension for your brand's visual content.",
    Url: "/services/3d-animation",
    videoUrl: "/videos/Animation_Video.mp4",
  },
];

const OurServices = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const serviceRefs = useRef([]);

  // Handling window resize to toggle mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Setup InView observers for each service
  useEffect(() => {
    if (isMobile) {
      const observers = services.map((_, index) => {
        const observer = new IntersectionObserver(
          (entries) => {
            const [entry] = entries;
            if (entry.isIntersecting) {
              setHoveredIndex(index);
            }
          },
          {
            threshold: 0.6,
            rootMargin: "-40% 0px -40% 0px",
          }
        );

        if (serviceRefs.current[index]) {
          observer.observe(serviceRefs.current[index]);
        }

        return observer;
      });

      return () => {
        observers.forEach((observer) => observer.disconnect());
      };
    }
  }, [isMobile]);

  return (
    <div
      className="relative w-full min-h-[700px] px-5 py-16 mt-16 overflow-hidden"
      id="our-services"
    >
      <div className="absolute rounded-[36px] mx-[20px] inset-0 z-0">
        <Image
          src={FooterBg || "/fallback-image.jpg"}
          alt="background image"
          fill
          className="rounded-[36px]"
          style={{ objectFit: "cover" }}
          priority={false}
          loading="lazy"
          onLoad={()=>{<ButterflyLoader/>}}
        />
      </div>
      <div className="relative z-10 w-full  px-5 sm:px-7 md:px-10 lg:px-12 2xl:px-0 2xl:container 2xl:mx-auto">
        <SectionHeader
          title="Our Services"
          desc="Tailored Creative Solutions to Elevate Your Brand and Business"
        />

        <div className="mt-16 rounded-3xl overflow-hidden">
          <div
            data-aos="fade-up"
            className="flex  flex-col lg:flex-row justify-center gap-2"
          >
            {services.map((service, index) => {
              // Save refs for mobile scroll detection
              const setServiceRef = (el) => {
                serviceRefs.current[index] = el;
              };

              return (
                <div
                  ref={setServiceRef}
                  key={index}
                  onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                  onClick={() => isMobile && setHoveredIndex(index)}
                  className={`relative  overflow-hidden transition-all duration-500 ease-in-out 
                    ${
                      hoveredIndex === index
                        ? isMobile
                          ? "h-[500px] mb-4"
                          : "lg:w-[45%] h-[700px]"
                        : isMobile
                        ? "h-[150px] mb-4"
                        : "lg:w-[13.75%] h-[700px]"
                    }`}
                >
                  {/* Background Image or Video */}
                  {/* <video
                    src={service.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="absolute blur-sm inset-0 w-full h-full object-cover"
                  ></video> */}

                  {/* <VideoPlayer additionalStyling="absolute blur-sm inset-0 w-full h-full object-cover" src={service.videoUrl} /> */}

                  <div className="absolute inset-0  bg-black opacity-55"></div>

                  <div
                    className={`absolute inset-0 ${
                      hoveredIndex === index && !isMobile ? "hidden" : "flex"
                    }  items-center lg:items-end lg:-translate-y-[110px] justify-center`}
                  >
                    <h3
                      className={`text-white lg:w-full text-start  text-2xl md:text-5xl font-medium tracking-wider ${
                        isMobile ? "lg:hidden" : "transform -rotate-90"
                      } whitespace-nowrap z-10 absolute lg:static ${
                        hoveredIndex === index ? "top-8 left-8" : ""
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Content when hovered/active */}
                  {hoveredIndex === index && (
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div
                        className={`flex ${
                          isMobile
                            ? "flex-col"
                            : "flex-row justify-start items-end gap-8"
                        }`}
                      >
                        {!isMobile && (
                          <h3
                            className={`text-white text-4xl  font-medium tracking-wider transform -rotate-90 whitespace-nowrap`}
                            style={{ width: "35px" }}
                          >
                            {service.title}
                          </h3>
                        )}
                        <div className="grid gap-6">
                          {isMobile && (
                            <h3 className="text-white hidden lg:block text-2xl lg:text-5xl font-medium mb-2">
                              {service.title}
                            </h3>
                          )}
                          <p className="text-white Poppins lg:text-xl leading-relaxed max-w-md descOpacity">
                            {service.des}
                          </p>
                          <Link
                            href={service.Url}
                            className="inline-flex descOpacity Poppins items-center gap-1 w-full justify-center h-[48px] text-white border border-primary rounded-full px-8 py-2 font-medium transition-colors duration-300"
                          >
                            View Detail
                            <ArrowIcon width="15" height="15" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;

// "use client";
// import { ArrowIcon } from "@/assets/icons";
// import { FooterBg } from "@/assets/images";
// import SectionHeader from "@/components/SectionHeader";
// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect, useState, useRef } from "react";
// import { useInView } from "react-intersection-observer";

// const services = [
//   {
//     title: "UI/UX DESIGN",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "GRAPHIC DESIGN",
//     des: "Professional graphic design services that communicate your brand message with compelling visuals and creative elements.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "WEB DESIGN",
//     des: "Custom website development that combines stunning aesthetics with powerful functionality for optimal user experience.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "MOTION GRAPHIC",
//     des: "Dynamic motion graphics that bring your ideas to life with fluid animation and engaging visual storytelling.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "3D ANIMATION",
//     des: "Immersive 3D animations that create depth and dimension for your brand's visual content.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
// ];

// const OurServices = () => {
//   const [hoveredIndex, setHoveredIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const serviceRefs = useRef([]);

//   // Handling window resize to toggle mobile view
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Setup InView observers for each service
//   useEffect(() => {
//     if (isMobile) {
//       const observers = services.map((_, index) => {
//         const observer = new IntersectionObserver(
//           (entries) => {
//             const [entry] = entries;
//             if (entry.isIntersecting) {
//               setHoveredIndex(index);
//             }
//           },
//           {
//             threshold: 0.6,
//             rootMargin: "-40% 0px -40% 0px",
//           }
//         );

//         if (serviceRefs.current[index]) {
//           observer.observe(serviceRefs.current[index]);
//         }

//         return observer;
//       });

//       return () => {
//         observers.forEach((observer) => observer.disconnect());
//       };
//     }
//   }, [isMobile]);

//   return (
//     <div className="relative w-full min-h-[700px] py-16">
//       <div className="absolute inset-0 z-0">
//         <Image
//           src={FooterBg || "/fallback-image.jpg"}
//           alt="background image"
//           fill
//           style={{ objectFit: "cover" }}
//         />
//       </div>

//       <div className="relative z-10 container mx-auto px-4">
//         <SectionHeader
//           title="Our Services"
//           desc="Tailored Creative Solutions to Elevate Your Brand and Business"
//         />

//         <div className="mt-16">
//           <div className="flex flex-col lg:flex-row justify-center gap-2">
//             {services.map((service, index) => {
//               // Save refs for mobile scroll detection
//               const setServiceRef = (el) => {
//                 serviceRefs.current[index] = el;
//               };

//               return (
//                 <div
//                   ref={setServiceRef}
//                   key={index}
//                   onMouseEnter={() => !isMobile && setHoveredIndex(index)}
//                   onClick={() => isMobile && setHoveredIndex(index)}
//                   className={`relative rounded-lg overflow-hidden transition-all duration-500 ease-in-out
//                     ${hoveredIndex === index
//                       ? isMobile ? "h-[600px] mb-4" : "lg:w-[45%] h-[695px]"
//                       : isMobile ? "h-[150px] mb-4" : "lg:w-[172px] h-[695px]"}`}
//                 >
//                   {/* Background Image or Video */}
//                   <video
//                     src={service.videoUrl}
//                     autoPlay
//                     muted
//                     loop
//                     playsInline
//                     className="absolute inset-0 w-full h-full object-cover"
//                   ></video>

//                   {/* Service Title (Rotated Text) - Always Visible for desktop, not on mobile when active */}
//                   <div
//                     className={`absolute inset-0 ${
//                       hoveredIndex === index ? "hidden" : "flex"
//                     } items-center justify-center`}
//                   >
//                     <h3
//                       className={`text-white text-5xl font-medium tracking-wider ${isMobile ? "" : "transform -rotate-90"} whitespace-nowrap`}
//                       style={{
//                         position: "absolute",
//                         transformOrigin: "center center",
//                       }}
//                     >
//                       {service.title}
//                     </h3>
//                   </div>

//                   {/* Content when hovered/active */}
//                   {hoveredIndex === index && (
//                     <div className="absolute inset-0 flex flex-col justify-end p-8">
//                       <div className={`flex ${isMobile ? "flex-col" : "justify-end items-end gap-8"}`}>
//                         {!isMobile && (
//                           <h3 className="text-white w-[35px] text-4xl font-bold tracking-wider transform -rotate-90 whitespace-nowrap">
//                             {service.title}
//                           </h3>
//                         )}
//                         <div className="grid gap-6">
//                           {isMobile && (
//                             <h3 className="text-white text-5xl font-bold mb-2">
//                               {service.title}
//                             </h3>
//                           )}
//                           <p className="text-white text-xl leading-relaxed max-w-md">
//                             {service.des}
//                           </p>
//                           <Link
//                             href={service.Url}
//                             className="inline-flex items-center gap-1 w-full justify-center text-white border border-primary rounded-full px-6 py-2  font-medium transition-colors duration-300"
//                           >
//                             View Detail
//                             <ArrowIcon width="15" height="15" />
//                           </Link>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurServices;
