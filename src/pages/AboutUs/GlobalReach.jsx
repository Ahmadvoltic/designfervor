'use client'
import { SmallStarIcon } from "@/assets/icons";
import { MainBackground } from "@/assets/images";
import ButterflyLoader from "@/components/ButterflyLoader";
import Description from "@/components/Texts/Description";
import SecondaryText from "@/components/Texts/SecondaryText";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";

const GlobalReach = () => {
  const GlobalReachPoints = [
    {
      label: "Happy Clients",
      value: "40K",
      numericValue: 40000,
    },
    {
      label: "Project Completed",
      value: "50K",
      numericValue: 50000,
    },
    {
      label: "Team Members",
      value: "245",
      numericValue: 245,
    },
    {
      label: "Digital Products",
      value: "550",
      numericValue: 550,
    },
  ];

  const [counts, setCounts] = useState(GlobalReachPoints.map(() => 0));
  const [isVisible, setIsVisible] = useState(false);
  const counterSectionRef = useRef(null);

  useEffect(() => {
    // Create an intersection observer to detect when the counter section is visible
    const observer = new IntersectionObserver(
      (entries) => {
        // Check if the component is intersecting with the viewport
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      {
        root: null, // Use the viewport as the root
        rootMargin: "0px", // No margin
        threshold: 0.1, // Trigger when at least 10% of the element is visible
      }
    );

    // Start observing the counter section
    if (counterSectionRef.current) {
      observer.observe(counterSectionRef.current);
    }

    // Clean up the observer when component unmounts
    return () => {
      if (counterSectionRef.current) {
        observer.unobserve(counterSectionRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    // Create separate animation for each counter
    const intervals = GlobalReachPoints.map((point, index) => {
      const targetValue = point.numericValue;
      const duration = 2000; // Animation duration in ms
      const steps = 60; // Number of steps for the animation
      const stepValue = targetValue / steps;
      let currentStep = 0;

      return setInterval(() => {
        if (currentStep < steps) {
          setCounts(prevCounts => {
            const newCounts = [...prevCounts];
            // Calculate new count value
            newCounts[index] = Math.min(Math.round(stepValue * currentStep), targetValue);
            return newCounts;
          });
          currentStep++;
        } else {
          // Ensure we reach exactly the target value
          setCounts(prevCounts => {
            const newCounts = [...prevCounts];
            newCounts[index] = targetValue;
            return newCounts;
          });
        }
      }, duration / steps);
    });

    // Clear all intervals on cleanup
    return () => intervals.forEach(interval => clearInterval(interval));
  }, [isVisible]);

  // Format the count values similar to the original format
  const formatCount = (count, originalValue) => {
    if (originalValue.endsWith('K')) {
      return count >= 1000 ? `${Math.round(count/1000)}K` : count;
    }
    return count.toString();
  };

  return (
    <div className="w-full h-auto px-5">
      <div
        data-aos="zoom-out-up"
        className="w-full h-auto rounded-[36px] py-[60px] px-12 relative overflow-hidden"
      >
        <Image
          width={1440}
          height={1440}
          alt="DarkBackground"
          className="w-full h-full object-cover absolute top-0 left-0 -z-10"
          src={MainBackground}
            priority={false} 
  loading="lazy"
  onLoad={()=>{<ButterflyLoader/>}}
        />
        <div className="container mx-auto flex flex-col xl:flex-row justify-center gap-12">
        <div className="w-[70vw] lg:w-[529px] h-auto flex flex-col gap-6">
          <p data-aos="fade-up" data-aos-delay="500" className="font-medium text-[33px] uppercase text-white">
            Global Reach, Unmatched Excellence
          </p>
          <Description
            dataAos="fade-up"
            dataAosDelay={600}
            textColor="text-white"
            text="Innovative designs align with user expectations to ensure satisfaction, usability, and impactful results. We deliver solutions that balance aesthetics and functionality."
          />
        </div>
        <div 
          ref={counterSectionRef} 
          className="flex-1 h-auto grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 lg:gap-y-[60px]"
        >
          {GlobalReachPoints.map((v, i) => {
            return (
              <div key={i}  className="w-auto h-auto flex justify-start items-center lg:items-end gap-2.5">
                <SecondaryText 
                  dataAos="fade-up" 
                  dataAosDelay={550} 
                  textColor="text-white" 
                  text={formatCount(counts[i], v.value)} 
                  additionalStyling="leading-[60px]" 
                />
                <div data-aos="fade-right" data-aos-delay="1400" className="w-auto h-auto flex flex-row gap-3 lg:gap-0 lg:flex-col">
                  <SmallStarIcon width="20" height="20" fill="white" />
                  <Description
                    textColor="text-primary"
                    text={v.label}
                    additionalStyling="Poppins"
                  />
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalReach;

// import { SmallStarIcon } from "@/assets/icons";
// import { MainBackground } from "@/assets/images";
// import Description from "@/components/Texts/Description";
// import SecondaryText from "@/components/Texts/SecondaryText";
// import Image from "next/image";
// import React from "react";

// const GlobalReach = () => {
//   const GlobalReachPoints = [
//     {
//       label: "Happy Clients",
//       value: "40K",
//     },
//     {
//       label: "Project Completed",
//       value: "50K",
//     },
//     {
//       label: "Team Members",
//       value: "245",
//     },
//     {
//       label: "Digital Products",
//       value: "550",
//     },
//   ];

//   return (
//     <div className="w-full h-auto px-5">
//       <div data-aos="zoom-out-up" className="w-full h-auto rounded-[36px] py-[60px] px-12 relative overflow-hidden">
//         <Image
//           width={1440}
//           height={1440}
//           alt="DarkBackground"
//           className="w-full h-full object-cover absolute top-0 left-0 -z-10"
//           src={MainBackground}
//         />
//         <div className="container mx-auto flex flex-col xl:flex-row justify-center gap-12">
//         <div className="w-[70vw] lg:w-[529px] h-auto flex flex-col gap-6">
//           <p data-aos="fade-up" data-aos-delay="500" className="font-medium text-[33px] uppercase text-white">
//             Global Reach, Unmatched Excellence
//           </p>
//           <Description
//           dataAos={`fade-up`}
//           dataAosDelay={600}
//             textColor="text-white"
//             text="Innovative designs align with user expectations to ensure satisfaction, usability, and impactful results. We deliver solutions that balance aesthetics and functionality."
//           />
//         </div>
//         <div className="flex-1 h-auto grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 lg:gap-y-[60px]">
//           {GlobalReachPoints.map((v, i) => {
//             return (
//               <div key={i} className="w-auto h-auto flex justify-start items-center lg:items-end gap-2.5">
//                 <SecondaryText dataAos={`fade-up`} dataAosDelay={550} textColor="text-white" text={v.value} additionalStyling={`leading-[60px]`} />
//                 <div data-aos="fade-right" data-aos-delay="1400" className="w-auto h-auto flex flex-row gap-3 lg:gap-0 lg:flex-col">
//                   <SmallStarIcon width="20" height="20" fill="white" />
//                   <Description
//                     textColor="text-primary"
//                     text={v.label}
//                     additionalStyling={`Poppins`}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GlobalReach;
