"use client";
import { CompanyWhiteLogo, FooterBg, MainBackground } from "@/assets/images";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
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
import { usePathname, useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const socialMedia = [
  { icon: <Facebook className="w-6 h-6" />, href: "https://facebook.com" },
  { icon: <Linkdin className="w-6 h-6" />, href: "https://linkedin.com" },
  { icon: <Tweeter className="w-6 h-6" />, href: "https://twitter.com" },
];

const LinksName = [
  {
    linkName: "Pricing",
    Url: "/pricing",
  },
  {
    linkName: "About Us",
    Url: "/about-us",
  },
  {
    linkName: "Services",
    Url: "/",
  },
  {
    linkName: "Contact Us",
    Url: "/contact-us",
  },
  {
    linkName: "Privacy Policy",
    Url: "/privacy-policy",
  },
];

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
});

const Footer = () => {
  const router = useRouter();
  const pathName = usePathname();
  const emailInputRef = useRef(null);

  const [scrollButton, setScrollButton] = useState(false);
  const scrollToFooter = () => {
    const footerElement = document.getElementById("MainHeroSection");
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

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(newsletterSchema),
  });

  // Effect to enforce transparent background on the email input
  useEffect(() => {
    if (emailInputRef.current) {
      // Apply the transparent styles directly
      Object.assign(emailInputRef.current.style, {
        backgroundColor: "transparent !important",
        background: "transparent !important",
        WebkitAppearance: "none",
        MozAppearance: "none",
        appearance: "none",
        color: "white",
        caretColor: "white",
        WebkitTextFillColor: "white",
        boxShadow: "none !important",
        outline: "none !important",
      });

      // Add a class to help with CSS specificity
      emailInputRef.current.classList.add("transparent-input");
    }
  }, []);

  const handleScrollToServices = (e) => {
    if (pathName === "/") {
      const section = document.getElementById("our-services");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push("/#our-services");
    }
  };

  const onSubmit = async (data) => {
    console.log("the data that send", data);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();
      if (res.ok) {
        alert("Subscribed successfully");
        reset();
      } else {
        alert(responseData.message || "Something went wrong.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      id="footerSection"
      className="relative w-full py-5 sm:py-7 md:py-10 lg:py-12 xl:py-20 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-12 z-[100] grid gap-[100px] overflow-hidden"
    >
      {/* Important style tag to ensure email input stays transparent */}
      <style jsx global>{`
        .transparent-input {
          background-color: transparent !important;
          background: transparent !important;
          -webkit-appearance: none !important;
          -moz-appearance: none !important;
          appearance: none !important;
          color: white !important;
          caret-color: white !important;
          -webkit-text-fill-color: white !important;
          box-shadow: none !important;
          outline: none !important;
        }

        .transparent-input::placeholder {
          color: white !important;
          font-size: 20px !important;
          opacity: 0.8 !important;
        }

        .transparent-input:-webkit-autofill,
        .transparent-input:-webkit-autofill:hover,
        .transparent-input:-webkit-autofill:focus,
        .transparent-input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px transparent inset !important;
          -webkit-text-fill-color: white !important;
          transition: background-color 5000s ease-in-out 0s !important;
          background-color: transparent !important;
        }
      `}</style>

      <Image
        width={1440}
        height={1440}
        alt="DarkBackground"
        className={`w-full h-full object-cover absolute top-0 left-0 -z-10`}
        src={MainBackground}
      />

      <div
        onClick={scrollToFooter}
        className={`z-[50] absolute top-3 right-12 bg-[#CCFF001A] h-[52px] w-[28px] rounded-full flex items-start justify-center transition-all duration-300 ${
          scrollButton ? "pt-2" : "pt-8"
        }`}
      >
        <span className="w-[14px] h-[14px] rounded-full bg-primary block"></span>
      </div>
      <div className="w-full 2xl:container flex flex-col gap-10 lg:gap-25 mx-auto">
        <div className="flex flex-col xl:flex-row w-full gap-2.5 justify-between">
          <div data-aos="fade-right" className="grid gap-8">
            <div className="rounded-[8px] h-10 flex justify-center items-center w-[257px]  bg-primary gap-[10px] py-[10px] px-3">
              <Note
                text="Lets Start your journey"
                textColor="text-black"
                additionalStyling=" montserrat"
              />
            </div>
            <p className="uppercase text-[30px]  md:text-[48px] leading-tight font-medium text-white">
              <p>Partner with us to create</p>
              <p className="flex gap-4">
                a
                <p className="bg-primary h-[59px] flex justify-center items-center w-fit rounded-[12px] px-4 py-1 text-black">
                  compelling
                </p>
              </p>
              <p>narrative for your brand!</p>
            </p>
          </div>

          <div
            data-aos="fade-left"
            className="flex flex-col justify-start gap-8 items-start xl:items-end"
          >
            <div className="flex justify-end gap-4">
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
              <Note
                text="+1 206 701 6598"
                additionalStyling="text-lg Poppins"
              />
            </div>
            <div className="flex gap-1 items-center">
              <AtTheRate />
              <Note
                text="Info@designtingle"
                additionalStyling="text-lg Poppins"
              />
            </div>

            <div className="flex p-1 w-full max-h-[56px] max-w-[420px] rounded-full border border-primary overflow-hidden">
              <input
                ref={emailInputRef}
                type="email"
                placeholder=" EMAIL ADDRESS"
                className="transparent-input bg-transparent placeholder:text-primary text-primary px-5 py-3 w-full outline-none"
                {...register("email")}
                // autoComplete="off"
                // Add event handlers to enforce transparency even on focus/change
                onFocus={(e) => {
                  e.target.classList.add("transparent-input");
                }}
                onChange={(e) => {
                  e.target.classList.add("transparent-input");
                  register("email").onChange(e);
                }}
              />

              <button
                onClick={handleSubmit(onSubmit)}
                className="bg-primary text-black text-[16px] cursor-pointer px-5 font-medium rounded-full flex gap-1 Poppins items-center"
              >
                SUBSCRIBE <ArrowIcon height="16" width="16" fill="#000000" />
              </button>
            </div>
            {errors && (
              <p className="text-red-600 Poppins">{errors?.email?.message}</p>
            )}
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-offset="0"
          className="flex flex-col lg:flex-row gap-5 lg:gap-2.5 justify-between items-center"
        >
          <Image
            src={CompanyWhiteLogo || "this is company logo"}
            alt="this is company logo"
            width={150}
            height={46}
          />

          <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-5">
            {LinksName.map((v, i) => {
              const isServices = v.linkName === "Services";
              return isServices ? (
                <p
                  className="text-white cursor-pointer Poppins text-lg font-normal hover:text-primary "
                  key={i}
                  onClick={() => {
                    handleScrollToServices();
                  }}
                >
                  {v.linkName}
                </p>
              ) : (
                <Link
                  className="text-white Poppins text-lg font-normal hover:text-primary "
                  key={i}
                  href={v.Url}
                >
                  {v.linkName}
                </Link>
              );
            })}
          </div>

          <Note text="DesignTingle © 2025" additionalStyling="Poppins" />
        </div>
      </div>
    </div>
  );
};

export default Footer;

// "use client";
// import { CompanyWhiteLogo, FooterBg, MainBackground } from "@/assets/images";
// import Image from "next/image";
// import React from "react";
// import Note from "./Texts/Note";
// import {
//   ArrowIcon,
//   AtTheRate,
//   Facebook,
//   Linkdin,
//   PhoneIcon,
//   Tweeter,
// } from "@/assets/icons";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { z } from "zod";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// const socialMedia = [
//   { icon: <Facebook className="w-6 h-6" />, href: "https://facebook.com" },
//   { icon: <Linkdin className="w-6 h-6" />, href: "https://linkedin.com" },
//   { icon: <Tweeter className="w-6 h-6" />, href: "https://twitter.com" },
// ];

// const LinksName = [
//   {
//     linkName: "Pricing",
//     Url: "/pricing",
//   },
//   {
//     linkName: "About Us",
//     Url: "/about-us",
//   },
//   {
//     linkName: "Services",
//     Url: "/",
//   },
//   {
//     linkName: "Contact Us",
//     Url: "/contact-us",
//   },
//   {
//     linkName: "Privacy Policy",
//     Url: "/privacy-policy",
//   },
// ];

// const scrollToFooter = () => {
//   const footerElement = document.getElementById('MainHeroSection');

//   if (footerElement) {
//     footerElement.scrollIntoView({
//       behavior: 'smooth'
//     });
//   }
// };

// const newsletterSchema = z.object({
//   email: z.string().min(1, "Email is required").email("Invalid email format"),
// });

// const inputStyles = `
//   /* Reset all browser default styles for email input */
//   input[type="email"] {
//     -webkit-appearance: none;
//     -moz-appearance: none;
//     appearance: none;
//     background-color: transparent !important;
//     background: transparent !important;
//     box-shadow: none !important;
//     color: white;
//   }

//   input[type="email"]:focus,
//   input[type="email"]:active,
//   input[type="email"]:hover {
//     background-color: transparent !important;
//     background: transparent !important;
//     box-shadow: none !important;
//     outline: none !important;
//   }

//   /* For webkit browsers like Chrome, Safari */
//   input[type="email"]::-webkit-input-placeholder {
//     color: white;
//     font-size: 20px;
//   }

//   /* For Firefox */
//   input[type="email"]::-moz-placeholder {
//     color: white;
//     font-size: 20px;
//     opacity: 1;
//   }

//   /* For IE/Edge */
//   input[type="email"]:-ms-input-placeholder {
//     color: white;
//     font-size: 20px;
//   }

//   input[type="email"]::placeholder {
//     color: white;
//     font-size: 20px;
//   }

//   /* Force transparent background on autofill */
//   input[type="email"]:-webkit-autofill,
//   input[type="email"]:-webkit-autofill:hover,
//   input[type="email"]:-webkit-autofill:focus,
//   input[type="email"]:-webkit-autofill:active {
//     -webkit-box-shadow: 0 0 0 30px transparent inset !important;
//     -webkit-text-fill-color: white !important;
//     transition: background-color 5000s ease-in-out 0s;
//     background-color: transparent !important;
//   }
// `;

// const Footer = () => {
//   const router = useRouter();
//   const pathName = usePathname();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//     reset,
//   } = useForm({
//     resolver: zodResolver(newsletterSchema),
//   });
//   const handleScrollToServices = (e) => {
//     if (pathName === "/") {
//       const section = document.getElementById("our-services");
//       if (section) {
//         section.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       router.push("/#our-services");
//     }
//   };

//   const onSubmit = async (data) => {
//     console.log('the data that send',data)
//     try {
//       const res = await fetch("/api/newsletter", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });

//       const responseData = await res.json();
//       if (res.ok) {
//         // toast.success(responseData.message || "Subscribed successfully!");
//         alert('Sibscribed successfully')
//         reset();
//       } else {
//         // toast.error(responseData.message || "Something went wrong.");
//         alert(responseData.message || "Something went wrong.");
//       }
//     } catch (error) {
//       // toast.error("Something went wrong. Please try again.");
//       alert("Something went wrong. Please try again.");
//     }
//   };

//   const transparentInputStyle = {
//     backgroundColor: 'transparent',
//     background: 'transparent',
//     WebkitAppearance: 'none',
//     MozAppearance: 'none',
//     appearance: 'none',
//     color: 'white',
//     caretColor: 'white',
//     WebkitTextFillColor: 'white',
//     boxShadow: 'none',
//     outline: 'none',
//   };

//   return (
//     <div id="footerSection"  className="relative w-full py-5 sm:py-7 md:py-10 lg:py-12 xl:py-20 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-12 z-[100] grid gap-[100px] overflow-hidden">
//       <Image
//         width={1440}
//         height={1440}
//         alt="DarkBackground"
//         className="w-full h-full object-cover absolute top-0 left-0 -z-10"
//         src={MainBackground}
//       />

//       <div onClick={scrollToFooter} className="z-[50] absolute top-3 right-12 bg-[#CCFF001A] h-[52px] w-[28px] rounded-full flex items-start justify-center pt-2">
//           <span className="w-[14px] h-[14px] rounded-full bg-primary block"></span>
//         </div>
//       <div className="w-full 2xl:container flex flex-col gap-10 lg:gap-25 mx-auto">
//         <div className="flex flex-col xl:flex-row w-full gap-2.5 justify-between">
//           <div data-aos="fade-right" className="grid gap-8">
//             <div className="rounded-[8px] h-10 flex justify-center items-center w-[257px]  bg-primary gap-[10px] py-[10px] px-3">
//               <Note
//                 text="Lets Start your journey"
//                 textColor="text-black"
//                 additionalStyling=" montserrat"
//               />
//             </div>
//             <p className="uppercase text-[30px]  md:text-[48px] leading-tight font-medium text-white">
//               <p>Partner with us to create</p>
//               <p className="flex gap-4">
//                 a
//                 <p className="bg-primary h-[59px] flex justify-center items-center w-fit rounded-[12px] px-4 py-1 text-black">
//                   compelling
//                 </p>
//               </p>
//               <p>narrative for your brand!</p>
//             </p>
//           </div>

//           <div
//             data-aos="fade-left"
//             className="flex flex-col justify-start gap-8 items-start xl:items-end"
//           >
//             <div className="flex   justify-end gap-4">
//               {socialMedia.map((item, index) => (
//                 <Link
//                   key={index}
//                   href={item.href}
//                   className="bg-primary rounded-full size-12 flex items-center justify-center text-secondary hover:opacity-90 transition-opacity"
//                   aria-label="Social Links"
//                 >
//                   {item.icon}
//                 </Link>
//               ))}
//             </div>

//             <div className="flex gap-1 items-center">
//               <PhoneIcon />
//               <Note
//                 text="+1 206 701 6598"
//                 additionalStyling="text-lg Poppins"
//               />
//             </div>
//             <div className="flex gap-1 items-center">
//               <AtTheRate />
//               <Note
//                 text="Info@designtingle"
//                 additionalStyling="text-lg Poppins"
//               />
//             </div>

//             <div className="flex p-1 w-full max-h-[56px] max-w-[420px] rounded-full border border-primary overflow-hidden">
//             <input
//                         type="email"
//                         placeholder=" EMAIL ADDRESS"
//                           className="bg-transparent placeholder:text-primary text-primary px-5 py-3 w-full outline-none"
//                         style={transparentInputStyle}
//                         {...register("email")}
//                         // Add event handlers to ensure transparency
//                         onFocus={(e) => {
//                           Object.assign(e.target.style, transparentInputStyle);
//                         }}
//                         onChange={(e) => {
//                           Object.assign(e.target.style, transparentInputStyle);
//                           register("email").onChange(e);
//                         }}
//                        autoComplete= {false}
//                       />
//               {/* <input
//                 type="email"
//                 placeholder="Enter Your Email"
//                 className="bg-transparent placeholder:text-primary text-primary px-5 py-3 w-full outline-none"
//               /> */}
//               <button onClick={onSubmit} className="bg-primary text-black text-[16px] cursor-pointer  px-5  font-medium rounded-full flex gap-1 Poppins items-center">
//                 SUBSCRIBE <ArrowIcon height="16" width="16" fill="#000000" />
//               </button>
//             </div>
//           </div>
//         </div>
//         <div
//           data-aos="fade-up"
//           data-aos-offset="0"
//           className="flex flex-col lg:flex-row gap-5 lg:gap-2.5 justify-between items-center"
//         >
//           <Image
//             src={CompanyWhiteLogo || "this is company logo"}
//             alt="this is company logo"
//             width={150}
//             height={46}
//           />

//           <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-5">
//             {LinksName.map((v, i) => {
//               const isServices = v.linkName === "Services";
//               return isServices ? (
//                 <p
//                   className="text-white cursor-pointer Poppins text-lg font-normal hover:text-primary "
//                   key={i}
//                   onClick={() => {
//                     handleScrollToServices();
//                   }}
//                 >
//                   {v.linkName}
//                 </p>
//               ) : (
//                 <Link
//                   className="text-white Poppins text-lg font-normal hover:text-primary "
//                   key={i}
//                   href={v.Url}
//                 >
//                   {v.linkName}
//                 </Link>
//               );
//             })}
//           </div>

//           <Note text="DesignTingle © 2025" additionalStyling="Poppins" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Footer;
