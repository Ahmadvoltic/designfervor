"use client";
import { ArrowIcon } from "@/assets/icons";
import { FooterBg } from "@/assets/images";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { useInView } from "react-intersection-observer";

const services = [
  {
    title: "UI/UX DESIGN",
    des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
    Url: "#",
    videoUrl: "/videos/AnimationWorkVideo.mp4",
  },
  {
    title: "GRAPHIC DESIGN",
    des: "Professional graphic design services that communicate your brand message with compelling visuals and creative elements.",
    Url: "#",
    videoUrl: "/videos/AnimationWorkVideo.mp4",
  },
  {
    title: "WEB DESIGN",
    des: "Custom website development that combines stunning aesthetics with powerful functionality for optimal user experience.",
    Url: "#",
    videoUrl: "/videos/AnimationWorkVideo.mp4",
  },
  {
    title: "MOTION GRAPHIC",
    des: "Dynamic motion graphics that bring your ideas to life with fluid animation and engaging visual storytelling.",
    Url: "#",
    videoUrl: "/videos/AnimationWorkVideo.mp4",
  },
  {
    title: "3D ANIMATION",
    des: "Immersive 3D animations that create depth and dimension for your brand's visual content.",
    Url: "#",
    videoUrl: "/videos/AnimationWorkVideo.mp4",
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
    <div className="relative w-full min-h-[700px] py-16">
      <div className="absolute inset-0 z-0">
        <Image
          src={FooterBg || "/fallback-image.jpg"}
          alt="background image"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <SectionHeader
          title="Our Services"
          desc="Tailored Creative Solutions to Elevate Your Brand and Business"
        />

        <div className="mt-16">
          <div className="flex flex-col lg:flex-row justify-center gap-2">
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
                  className={`relative rounded-lg overflow-hidden transition-all duration-500 ease-in-out 
                    ${hoveredIndex === index 
                      ? isMobile ? "h-[600px] mb-4" : "lg:w-[45%] h-[695px]" 
                      : isMobile ? "h-[150px] mb-4" : "lg:w-[172px] h-[695px]"}`}
                >
                  {/* Background Image or Video */}
                  <video
                    src={service.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  ></video>

                  {/* Service Title (Rotated Text) - Always Visible for desktop, not on mobile when active */}
                  <div
                    className={`absolute inset-0 ${
                      hoveredIndex === index ? "hidden" : "flex"
                    } items-center justify-center`}
                  >
                    <h3
                      className={`text-white text-5xl font-medium tracking-wider ${isMobile ? "" : "transform -rotate-90"} whitespace-nowrap`}
                      style={{
                        position: "absolute",
                        transformOrigin: "center center",
                      }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Content when hovered/active */}
                  {hoveredIndex === index && (
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className={`flex ${isMobile ? "flex-col" : "justify-end items-end gap-8"}`}>
                        {!isMobile && (
                          <h3 className="text-white w-[35px] text-4xl font-bold tracking-wider transform -rotate-90 whitespace-nowrap">
                            {service.title}
                          </h3>
                        )}
                        <div className="grid gap-6">
                          {isMobile && (
                            <h3 className="text-white text-5xl font-bold mb-2">
                              {service.title}
                            </h3>
                          )}
                          <p className="text-white text-xl leading-relaxed max-w-md">
                            {service.des}
                          </p>
                          <Link
                            href={service.Url}
                            className="inline-flex items-center gap-1 w-full justify-center text-white border border-primary rounded-full px-6 py-2  font-medium transition-colors duration-300"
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
// import React, { useEffect, useState } from "react";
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

//   // Handling window resize to toggle mobile view
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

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
//           <div className="flex flex-col lg:flex-row justify-center gap-2 h-[600px]">
//             {services.map((service, index) => {
//               const { ref, inView } = useInView({
//                 triggerOnce: false,
//                 rootMargin: "-40% 0px -40% 0px",
//               });

//               // Auto-set hoveredIndex on mobile
//               useEffect(() => {
//                 if (isMobile && inView) {
//                   setHoveredIndex(index);
//                 }
//               }, [inView, isMobile, index]);

//               return (
//                 <div
//                   ref={ref}
//                   key={index}
//                   onMouseEnter={() => !isMobile && setHoveredIndex(index)}
//                   className={`relative rounded-lg overflow-hidden transition-all duration-500 ease-in-out ${
//                     hoveredIndex === index
//                       ? "lg:w-[45%] w-full"
//                       : "lg:w-[13.75%] w-full"
//                   }`}
//                   style={{ height: "600px" }}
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

//                   {/* Service Title (Rotated Text) - Always Visible */}
//                   <div
//                     className={`absolute inset-0 ${
//                       hoveredIndex === index ? "hidden" : "flex"
//                     } items-center justify-center`}
//                   >
//                     <h3
//                       className="text-white text-4xl font-bold tracking-wider transform lg:-rotate-90 whitespace-nowrap"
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
//                       <div className="flex justify-end items-end gap-8 ">
//                         <h3 className="text-white w-[35px] text-4xl font-bold tracking-wider transform -rotate-90 whitespace-nowrap">
//                           {service.title}
//                         </h3>
//                         <div className="grid gap-6">
//                           <p className="text-white text-base leading-relaxed  max-w-md">
//                             {service.des}
//                           </p>
//                           <Link
//                             href={service.Url}
//                             className="inline-flex items-center gap-1 w-full justify-center  text-white border border-primary rounded-full px-6 py-2  hover:bg-primary hover:text-black transition-colors duration-300"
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

// "use client";
// import { FooterBg } from "@/assets/images";
// import SectionHeader from "@/components/SectionHeader";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";
// import { useInView } from "react-intersection-observer";

// const services = [
//   {
//     title: "UiUX Design",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "UiUX Design",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "UiUX Design",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "UiUX Design",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
//   {
//     title: "UiUX Design",
//     des: "We create seamless, engaging user experiences by blending innovative design with intuitive interfaces, focusing on enhancing satisfaction and streamlining interactions across digital platforms.",
//     Url: "#",
//     videoUrl: "/videos/AnimationWorkVideo.mp4",
//   },
// ];

// const OurServices = () => {
//   const [hoveredIndex, setHoveredIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);

//   const rotationStyle = {
//     animation: "rotate 10s linear infinite",
//     transformOrigin: "center center",
//   };

//   const [email, setEmail] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission logic here
//     console.log("Email submitted:", email);
//     setEmail("");
//   };

//   // Handling window resize to toggle mobile view
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 1024); // Tailwind lg: breakpoint = 1024px
//     };

//     handleResize(); // run on mount
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);
//   return (
//     <div className="relative w-full px-5 min-h-[500px] py-16">
//       {" "}
//       {/* Added min-height and padding */}
//       <div className="absolute inset-0 z-0">
//         <Image
//           src={FooterBg || "/fallback-image.jpg"}
//           alt="background image"
//           fill
//           style={{ objectFit: "cover" }}
//         />
//       </div>
//       <div className="relative z-10 container mx-auto rounded-[36px] grid gap-[60px]">
//         {" "}
//         {/* Fixed typo and added relative */}
//         <SectionHeader
//           title="Our Services"
//           desc="Tailored Creative Solutions to Elevate Your Brand and Business"
//         />

//       <div className="rounded-3xl  gap-4">
//         <div className="flex flex-col lg:flex-row  justify-center gap-[10px]">
//           {services.map((v, index) => {
//             const { ref, inView } = useInView({
//               triggerOnce: false, // Will not trigger only once, but every time the threshold is crossed
//               rootMargin: "-60% 0px -40% 0px", // Trigger when the element reaches the top (adjust this as needed)
//             });

//             // Auto-set hoveredIndex on mobile
//             useEffect(() => {
//               if (isMobile && inView) {
//                 setHoveredIndex(index); // Set hoveredIndex when in view for mobile
//               }
//             }, [inView, isMobile]);

//             return (
//               <div
//                 ref={ref}
//                 key={index}
//                 onMouseEnter={() => !isMobile && setHoveredIndex(index)} // Only trigger hover on non-mobile
//                 className={`relative rounded-[12px]  h-[80px] lg:h-[659px] transition-all duration-500 ease-in-out ${
//                   hoveredIndex === index
//                     ? "w-full lg:w-[35%] h-[659px]"
//                     : "  w-full lg:w-[12%]"
//                 }`}
//               >
//                 <video
//                   src={v.videoUrl}
//                   autoPlay
//                   muted
//                   loop
//                   className="w-full h-full object-cover"
//                 ></video>

//                 {hoveredIndex === index && (
//                   <div className="absolute inset-0 flex flex-col justify-end p-4 transition-opacity duration-300 opacity-100">
//                     <p className="text-primary text-[16px]">{v.title}</p>
//                     <h3 className="text-white text-[20px] font-normal leading-tight">
//                       {v.des}
//                     </h3>
//                   </div>
//                 )}

//                 <div
//                   className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-[12px] transition-opacity duration-300 ${
//                     hoveredIndex === index ? "opacity-0" : "opacity-100"
//                   }`}
//                 />
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default OurServices;
