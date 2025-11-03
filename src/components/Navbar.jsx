"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import PrimaryButton from "./Buttons/PrimaryButton";
import { Logo } from "@/assets/images";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";


const Navbar = () => {
  const pathName = usePathname();
  const pageMap = {
    "/": "Home",
    "/projects": "Projects",
    "/about-us": "About Us",
    "/contact-us": "Contact Us",
    "/pricing": "Pricing",
  };

  const currentPage = pageMap[pathName] || "Home";

  const navLinks = [
    { label: "Home", url: "/" },
    { label: "Projects", url: "/services/web-design" },
    { label: "About Us", url: "/about-us" },
    { label: "Contact Us", url: "/contact-us" },
    { label: "Pricing", url: "/pricing" },
  ];

  const router = useRouter();

  const handleScrollToServices = (e) => {
    setIsProjectsVisible(true);
    if (pathName === "/") {
      const section = document.getElementById("ourPortfolio-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.replace("/#ourPortfolio-section");
    }
  };

  const [isProjectsVisible, setIsProjectsVisible] = useState(false);

  useEffect(() => {
    let observer;

    const observeProjectsSection = () => {
      const section = document.getElementById("ourPortfolio-section");
      if (!section) return;

      observer = new IntersectionObserver(
        ([entry]) => {
          setIsProjectsVisible(entry.isIntersecting);
          // console.log("Services section visible:", entry.isIntersecting);
        },
        { threshold: 0.5 }
      );

      observer.observe(section);
    };

    setTimeout(observeProjectsSection, 300);

    return () => {
      if (observer) observer.disconnect();
    };
  }, [pathName]);

  useEffect(() => {
    setIsProjectsVisible(false);
  }, [pathName]);

  const [page, setPage] = useState(currentPage);
  const [showMenu, setShowMenu] = useState(true);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Use a plain JS object instead of TypeScript typing
  const spanPositionMap = {
    Home: "left-3 w-[108.41px]",
    // Projects: "left-[118px] w-[129.61px]",
    "About Us": "left-[247px] w-[139.23px]",
    "Contact Us": "left-[390px] w-[160.06px]",
    Pricing: "left-[550px] w-[118.19px]",
  };

  var spanPosition = isProjectsVisible
    ? "left-[118px] w-[129.61px]"
    : spanPositionMap[page] || "left-3 w-[100px]";

  useEffect(() => {
    const handleScroll = () => {
      setShowMenu(false);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        setShowMenu(true);
      }, 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > window.innerHeight / 4) {
        // 50vh
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  

  return (
    <nav
      className={`w-full h-auto py-5 px-5 sm:px-7 md:px-10 lg:px-12 xl:px-25 overflow-hidden ${
        pathName === "/" ? "fixed" : "sticky bg-white"
      } ${scrolled ? "bg-white" : ""} translate-all duration-300 top-0 z-50`}
    >
      <div
        data-aos="fade-down"
         data-aos-offset="0"
        className="container mx-auto w-full h-auto flex justify-between items-center gap-2.5"
      >
        {/* Logo */}
        <div
          onClick={()=> router.push("/")}
          data-aos="fade-right"
          className="w-[123px] h-[38.02px] overflow-hidden cursor-pointer flex justify-start items-center"
        >
          {/* <Image
            width={130}
            height={50}
            alt="Tingle_Logo"
            className="w-full h-full object-contain"
            src={Logo}
              priority={true} // Set to true only for above-the-fold images

          /> */}
        </div>
        {/* Meeting Button */}
        <div data-aos="fade-left" className="hidden md:block">
          <PrimaryButton buttonText="Book a Meeting with Us" />
        </div>
        <div
          className="block md:!hidden cursor-pointer newtoggle"
          onClick={() => setShowMobileMenu((prev) => !prev)}
        >
          <div className="newbars" id="newbar1"></div>
          <div className="newbars" id="newbar2"></div>
          <div className="newbars" id="newbar3"></div>
        </div>
      </div>
      <div
        className={`w-full overflow-hidden transition-all duration-500 bg-secondary rounded-2xl mt-3 ${
          showMobileMenu ? "openMobileNav" : `offMobileNav hidden`
        }`}
      >
        <ul className="w-full h-auto flex flex-col items-center py-8 gap-3">
          {navLinks.map((v, i) => {
            return (
              <Link
                key={i}
                href={v.url}
                onClick={() => setShowMobileMenu(false)}
              >
                <li className="text-white Poppins font-medium">{v.label}</li>
              </Link>
            );
          })}
        </ul>
        <PrimaryButton
          buttonText="Book a Meeting with Us!"
          additionalStyling={`mx-auto`}
        />
      </div>

      <div
        className={`fixed left-1/2 -translate-x-1/2 z-40 transition-all duration-700 ${
          showMenu ? "navbani" : "-bottom-full"
        } hidden md:block scale-75 lg:scale-75 xl:scale-100`}
      >
        <ul className="w-fit h-auto flex justify-center items-center p-3 rounded-full bg-white relative border-2 border-solid border-primary shadow-[0px_1px_15px_0px_#0000000A]">
          {navLinks.map((v, i) => {
            const isProjects = v.label === "Projects";
            return isProjects ? (
                <li
                  key={i}
                  onClick={() => {
                    // setPage(v.label);
                    handleScrollToServices();
                    setShowMobileMenu(false);
                  }}
                  className={`cursor-pointer z-20 font-semibold text-xl text-black whitespace-nowrap py-[11px] px-6 rounded-full Poppins`}
                >
                  {v.label}
                </li>
            ) : (
                <Link
                  href={v.url}
                  key={i}
                  className="z-20"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <li
                    onClick={() => setPage(v.label)}
                    className={`font-semibold text-xl text-black whitespace-nowrap py-[11px] px-6 rounded-full Poppins`}
                  >
                    {v.label}
                  </li>
                </Link>
            );
          })}
          <span
            className={`h-[54px] rounded-full bg-primary z-10 absolute top-1/2 -translate-y-1/2 transition-all duration-300 ${spanPosition}`}
          />
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
