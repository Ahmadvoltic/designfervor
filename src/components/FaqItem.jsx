"use client";
import React from "react";
import Question from "./Texts/Question";
import { MinusIcon, PlusIcon } from "@/assets/icons";

const FaqItem = ({ keyValue, question, answer, delay, isOpen, onToggle }) => {
  return (
    <div
      key={keyValue}
      className={`w-full ${
        isOpen ? "bg-primary  p-8" : " px-5 pb-8"
      } transition-all duration-200 accordion rounded-3xl border-b border-solid border-[#1111110D] flex flex-col gap-8`}
    >
      {/* Question Section */}
      <button
        onClick={onToggle}
        className={`relative pr-10 flex justify-between items-center w-full`}
      >
        <Question
          text={question}
          additionalStyling={`text-left leading-8 xl:leading-none ${
            keyValue === 3 && "leading-8"
          }`}
        />
        <div
          className={`size-11 absolute bg-secondary top-0 right-0 z-20 rounded-full flex justify-center items-center transition-transform duration-300`}
        >
          {isOpen ? <MinusIcon /> : <PlusIcon />}
        </div>
      </button>

      {/* Answer Section */}
      <div
        className={`${
          isOpen ? "h-auto" : "h-0"
        } transition-all duration-200 overflow-hidden w-full xl:w-[670px]`}
      >
        <p className={`font-medium text-base md:text-xl text-black Poppins`}>
          {answer}
        </p>
      </div>
    </div>
  );
};

export default FaqItem;
