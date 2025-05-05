"use client";
import { TickIcon } from "@/assets/icons";
import Note from "@/components/Texts/Note";
import React, { useState } from "react";

const ContactForm = () => {
  const typesOfProjects = [
    {
      label: "UI/UX Design",
      value: "uiux-design",
    },
    {
      label: "Web Design",
      value: "web-design",
    },
    {
      label: "Graphic Design",
      value: "graphic-design",
    },
    {
      label: "Motion Graphic",
      value: "motion-graphic",
    },
    {
      label: "App Design",
      value: "app-design",
    },
    {
      label: "Webflow Development",
      value: "webflow-development",
    },
    {
      label: "Other",
      value: "other",
    },
  ];
  const budgetList = [
    {
      label: "Less than $20k",
      value: "less-than-$20k",
    },
    {
      label: "$20k - $50k",
      value: "$20k-$50k",
    },
    {
      label: "$50k - $75k",
      value: "$50k-$75k",
    },
    {
      label: "$75k - $100k",
      value: "$75k-$100k",
    },
    {
      label: "$100k+",
      value: "$100k+",
    },
  ];

  const [projectType, setProjectType] = useState("uiux-design");
  const [budget, setBudget] = useState("uiux-design");
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);

  return (
    <div data-aos="fade-up" data-aos-delay="600" className="container mx-auto h-auto rounded-[40px] backdrop-blur-[20px] border border-solid p-3 sm:p-12 border-[#FFFFFF1A]">
      <form className="w-full lg:w-[744px] mx-auto h-auto flex flex-col gap-12">
        {/* Project Type */}
        <div className="w-full h-auto flex flex-col gap-6">
          <p className="font-medium text-center sm:text-left text-2xl text-white Poppins">
            Project Type
          </p>
          <ul className="flex justify-center items-center flex-wrap gap-4">
            {typesOfProjects.map((v, i) => {
              return (
                <li
                  key={i}
                  onClick={() => setProjectType(v.value)}
                  className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
                    projectType === v.value
                      ? "bg-primary text-black"
                      : "text-white"
                  } transition-all duration-300 Poppins whitespace-nowrap`}
                >
                  {v.label}
                </li>
              );
            })}
          </ul>
        </div>
        {/* Input Fields */}
        <div className="w-full h-auto flex flex-col gap-6">
          <div className="w-full h-auto flex flex-col gap-1">
            <input
              type="text"
              placeholder="First Name"
              id="name"
              className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white outline-none"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-1">
            <input
              type="text"
              placeholder="Last Name"
              id="name"
              className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white outline-none"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-1">
            <input
              type="text"
              placeholder="Email Address"
              id="name"
              className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white outline-none"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-1">
            <input
              type="text"
              placeholder="Company Name"
              id="name"
              className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white outline-none"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-1">
            <input
              type="text"
              placeholder="First Name"
              id="name"
              className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white outline-none"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-1 relative">
            <textarea
              id="projectDetails"
              placeholder="Project Details"
              className="w-full h-[245px] py-6 px-5 border border-solid border-primary rounded-[32px] placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white Poppins text-white resize-none outline-none"
            />
          </div>
        </div>
        {/* Budget */}
        <div className="w-full h-auto flex flex-col gap-6">
          <p className="font-medium text-2xl text-white Poppins">Budget</p>
          <ul className="flex justify-center items-center flex-wrap gap-4">
            {budgetList.map((v, i) => {
              return (
                <li
                  key={i}
                  onClick={() => setBudget(v.value)}
                  className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
                    budget === v.value ? "bg-primary text-black" : "text-white"
                  } transition-all duration-300 Poppins`}
                >
                  {v.label}
                </li>
              );
            })}
          </ul>
        </div>
        {/* Newsletter */}
        <div
          onClick={() => setSubscribeNewsletter(!subscribeNewsletter)}
          className="w-full h-auto flex justify-start items-center gap-2.5 cursor-pointer"
        >
          {subscribeNewsletter ? (
            <TickIcon />
          ) : (
            <>
              <span className="size-5 rounded-full border border-solid border-primary" />
            </>
          )}
          <Note text="Sign up for our newsletter to stay in touch." additionalStyling={`Poppins`} />
        </div>
        <div className="w-full h-auto flex justify-center items-center">
          <button className="w-fit h-[52px] rounded-full border border-solid border-primary bg-primary flex justify-center items-center px-20 Poppins font-medium text-base text-black">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
