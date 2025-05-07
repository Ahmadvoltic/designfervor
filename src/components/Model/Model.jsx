"use client";
import React, { useEffect, useState } from "react";
import { CloseIcon } from "@/assets/Icons";

const Model = ({ showModel, setShowModel, children, isPopup = false }) => {
  useEffect(() => {
    if (showModel) {
      document.body.style.overflow = "hidden"; // Disable scrolling
    } else {
      document.body.style.overflow = ""; // Restore scrolling
    }

    return () => {
      document.body.style.overflow = ""; // Ensure cleanup
    };
  }, [showModel]);

  const handleEscapeKey = (e) => {
    if (e.key === "Escape") {
      setShowModel(false);
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleEscapeKey);

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);
  const [aniStatus, setAniStatus] = useState(false);

  const ClosePopup = () => {
    setAniStatus(true);
    setTimeout(() => {
      setShowModel(false);
      setAniStatus(false);
    }, 400);
  };
  if (!showModel) return null;

  return (
    <main
      onClick={() => ClosePopup()}
      className={`fixed left-0 top-0 bg-[#18132B36] bg-opacity-40 ${
        isPopup ? "backdrop-blur-[10px]" : "backdrop-blur-[30px]"
      } h-screen w-screen z-[900] grid place-items-center`}
    >
      <section
        onClick={(e) => e.stopPropagation()}
        className={`bg-[#00000033] backdrop-blur-[300px] ${
          !isPopup && "p-7"
        } rounded-[40px] relative ${
          aniStatus
            ? isPopup
              ? "popupAniOff"
              : "modelAniOff"
            : isPopup
            ? "popupAni"
            : "modelAni"
        }`}
      >
        {!isPopup && (
          <span
            onClick={() => ClosePopup()}
            className="absolute top-7 right-7 rounded-full flex justify-center items-center bg-primaryColor hover:bg-opacity-90 size-8 cursor-pointer text-sm font-bold text-white z-20"
          >
            <CloseIcon />
          </span>
        )}
        {children}
      </section>
    </main>
  );
};

export default Model;
