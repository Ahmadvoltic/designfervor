"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import PrimaryButton from "./Buttons/PrimaryButton";
import { Logo } from "@/assets/images";
import Link from "next/link";

const Navbar = () => {
  const navLinks = [
    { label: "Home", url: "/" },
    { label: "Projects", url: "/projects" },
    { label: "About Us", url: "/about-us" },
    { label: "Contact Us", url: "/contact-us" },
    { label: "Pricing", url: "/pricing" },
  ];

  const [page, setPage] = useState("Home");
  const [showMenu, setShowMenu] = useState(true);
  const scrollTimeoutRef = useRef(null);

  // Use a plain JS object instead of TypeScript typing
  const spanPositionMap = {
    Home: "left-3 w-[108.41px]",
    Projects: "left-[118px] w-[129.61px]",
    "About Us": "left-[247px] w-[139.23px]",
    "Contact Us": "left-[390px] w-[160.06px]",
    Pricing: "left-[550px] w-[118.19px]",
  };

  const spanPosition = spanPositionMap[page] || "left-3 w-[100px]";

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

  return (
    <nav className="w-full h-auto py-5 px-25 overflow-hidden">
      <div className="container mx-auto w-full h-auto flex justify-between items-center gap-2.5">
        {/* Logo */}
        <div className="w-[123px] h-[38.02px] overflow-hidden flex justify-start items-center">
          <Image
            width={130}
            height={50}
            alt="Tingle_Logo"
            className="w-full h-full object-contain"
            src={Logo}
          />
        </div>
        {/* Meeting Button */}
        <PrimaryButton buttonText="Book a Meeting with Us" />
      </div>
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-40 transition-all duration-700 ${
          showMenu ? "bottom-10" : "-bottom-full"
        }`}
      >
        <ul className="w-fit h-auto flex justify-center items-center p-3 rounded-full bg-white relative border-2 border-solid border-primary shadow-[0px_1px_15px_0px_#0000000A]">
          {navLinks.map((v, i) => {
            return (
              <Link href={v.url} key={i} className="z-20">
                <li
                  onClick={() => setPage(v.label)}
                  className={`font-semibold text-xl text-black py-[11px] px-6 rounded-full flex justify-center items-center Poppins`}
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
