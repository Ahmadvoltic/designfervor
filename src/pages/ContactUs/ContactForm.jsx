"use client";
import { TickIcon } from "@/assets/icons";
import Model from "@/components/Model/Model";
import Note from "@/components/Texts/Note";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

// Define the form schema for validation
const zodSchema = z.object({
  projectType: z.string().min(1, "Project Type is required"),
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  companyName: z.string().min(1, "Company is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone is required")
    .refine((value) => /^\d+$/.test(value), {
      message: "Phone number must contain only digits",
    }),
  projectDetails: z.string().min(1, "Project Details is required"),
  budget: z.string().min(1, "Budget is required"),
  newsLetterSub: z.boolean().default(false),
});

// Custom input component with floating label
const FloatingLabelInput = ({ 
  label, 
  name, 
  type, 
  register, 
  error, 
  watch,
  onInput 
}) => {
  const value = watch(name);
  const [isFocused, setIsFocused] = useState(false);
  
  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
  
  const isActive = isFocused || (value && value.length > 0);
  
  return (
    <div className="w-full flex flex-col gap-1">
      <div className="relative">
        <input
          type={type}
          autoComplete="off"
          {...register(name)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onInput={onInput}
          placeholder=""
          className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full bg-transparent Poppins text-white outline-none"
        />
        <label 
          htmlFor={name}
          className={`absolute transition-all duration-300 pointer-events-none Poppins
            ${isActive 
              ? "-top-2 left-5 text-xs text-primary px-2 bg-[#0E0E0E]" 
              : "top-1/2 left-0 w-full px-5 transform -translate-y-1/2 text-sm sm:text-base text-white "
            }`}
        >
          {label}
        </label>
      </div>
      {error && (
        <span className="text-red-500 text-sm pl-5">{error.message}</span>
      )}
    </div>
  );
};

// Custom textarea component with floating label
const FloatingLabelTextarea = ({ 
  label, 
  name, 
  register, 
  error, 
  watch 
}) => {
  const value = watch(name);
  const [isFocused, setIsFocused] = useState(false);
  
  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
  
  const isActive = isFocused || (value && value.length > 0);
  
  return (
    <div className="w-full flex flex-col gap-1">
      <div className="relative">
        <textarea
          {...register(name)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder=""
          className="w-full h-[245px] py-6 px-5 border border-solid border-primary rounded-[32px] bg-transparent Poppins text-white resize-none outline-none"
        />
        <label 
          htmlFor={name}
          className={`absolute transition-all duration-300 pointer-events-none Poppins
            ${isActive 
              ? "-top-2 left-5 text-xs text-primary px-2 bg-[#0E0E0E]" 
              : "top-6 left-0 w-full px-5 text-sm sm:text-base text-white "
            }`}
        >
          {label}
        </label>
      </div>
      {error && (
        <span className="text-red-500 text-sm pl-5">{error.message}</span>
      )}
    </div>
  );
};

const ContactForm = ({ setIsSubmitting, setIsSubmitted, setIsError }) => {
  // Define project types
  const typesOfProjects = [
    { label: "UI/UX Design", value: "uiux-design" },
    { label: "Web Design", value: "web-design" },
    { label: "Graphic Design", value: "graphic-design" },
    { label: "Motion Graphic", value: "motion-graphic" },
    { label: "App Design", value: "app-design" },
    { label: "Webflow Development", value: "webflow-development" },
    { label: "Other", value: "other" },
  ];

  // Define budget options
  const budgetList = [
    { label: "Less than $20k", value: "less-than-$20k" },
    { label: "$20k - $50k", value: "$20k-$50k" },
    { label: "$50k - $75k", value: "$50k-$75k" },
    { label: "$75k - $100k", value: "$75k-$100k" },
    { label: "$100k+", value: "$100k+" },
  ];

  // Define input fields for mapping
  const inputFields = [
    { name: "firstName", label: "First Name", type: "text" },
    { name: "lastName", label: "Last Name", type: "text" },
    { name: "email", label: "Email Address", type: "text" },
    { name: "phoneNumber", label: "Phone Number", type: "tel" },
    { name: "companyName", label: "Company Name", type: "text" },
  ];

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting: formIsSubmitting },
  } = useForm({
    resolver: zodResolver(zodSchema),
    defaultValues: {
      projectType: "uiux-design", // Set default values
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      phoneNumber: "",
      projectDetails: "",
      budget: "less-than-$20k",
      newsLetterSub: false,
    },
  });

  // Watch form values
  const watchProjectType = watch("projectType");
  const watchBudget = watch("budget");
  const watchNewsLetterSub = watch("newsLetterSub");
  const watchAll = watch();

  // Form submission handler
  const onSubmit = async (data) => {
    const finalData = await data;
    console.log("Form data:", data);
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact-us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      const responseData = await res.json();
      console.log("response:", res);
      if (res.ok) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        reset(); // Reset form after successful submission
      } else {
        setIsSubmitted(false);
        setIsSubmitting(false);
        setIsError(true);
      }
    } catch (error) {
      setIsSubmitted(false);
      setIsSubmitting(false);
      setIsError(true);
    }
  };

  // Handler for project type selection
  const handleProjectTypeChange = (value) => {
    setValue("projectType", value, { shouldValidate: true });
  };

  // Handler for budget selection
  const handleBudgetChange = (value) => {
    setValue("budget", value, { shouldValidate: true });
  };

  // Handler for newsletter subscription
  const handleNewsletterChange = () => {
    setValue("newsLetterSub", !watchNewsLetterSub, { shouldValidate: true });
  };

  // Handler for phone number input to allow only digits
  const handlePhoneNumberInput = (e) => {
    const value = e.target.value;
    if (value === "" || /^\d+$/.test(value)) {
      setValue("phoneNumber", value, { shouldValidate: true });
    } else {
      e.preventDefault();
    }
  };

  return (
    <>
      <div
        data-aos="fade-up"
        data-aos-delay="600"
        className="container mx-auto h-auto rounded-[40px] backdrop-blur-[20px] border border-solid p-3 sm:p-12 border-[#FFFFFF1A]"
      >
        <form
          className="w-full lg:w-[744px] mx-auto h-auto flex flex-col gap-12"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Project Type */}
          <div className="w-full h-auto flex flex-col gap-6">
            <p className="font-medium text-center sm:text-left text-2xl text-white Poppins">
              Project Type
            </p>
            <ul className="flex justify-center items-center flex-wrap gap-4">
              {typesOfProjects.map((project, index) => (
                <li
                  key={index}
                  onClick={() => handleProjectTypeChange(project.value)}
                  className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
                    watchProjectType === project.value
                      ? "bg-primary text-black"
                      : "text-white"
                  } transition-all duration-300 Poppins whitespace-nowrap`}
                >
                  {project.label}
                </li>
              ))}
            </ul>
            {errors.projectType && (
              <span className="text-red-500 text-sm">
                {errors.projectType.message}
              </span>
            )}
          </div>

          {/* Input Fields */}
          <div className="w-full h-auto flex flex-col gap-6">
            {/* Map through input fields */}
            {inputFields.map((field, index) => (
              <FloatingLabelInput
                key={index}
                label={field.label}
                name={field.name}
                type={field.type}
                register={register}
                error={errors[field.name]}
                watch={watch}
                onInput={field.name === "phoneNumber" ? handlePhoneNumberInput : undefined}
              />
            ))}

            {/* Project Details Textarea */}
            <FloatingLabelTextarea
              label="Project Details"
              name="projectDetails"
              register={register}
              error={errors.projectDetails}
              watch={watch}
            />
          </div>

          {/* Budget */}
          <div className="w-full h-auto flex flex-col gap-6">
            <p className="font-medium text-2xl text-white Poppins">Budget</p>
            <ul className="flex justify-center items-center flex-wrap gap-4">
              {budgetList.map((budgetOption, index) => (
                <li
                  key={index}
                  onClick={() => handleBudgetChange(budgetOption.value)}
                  className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
                    watchBudget === budgetOption.value
                      ? "bg-primary text-black"
                      : "text-white"
                  } transition-all duration-300 Poppins`}
                >
                  {budgetOption.label}
                </li>
              ))}
            </ul>
            {errors.budget && (
              <span className="text-red-500 text-sm">
                {errors.budget.message}
              </span>
            )}
          </div>

          {/* Newsletter */}
          <div
            onClick={handleNewsletterChange}
            className="w-full h-auto flex justify-start items-center gap-2.5 cursor-pointer"
          >
            {watchNewsLetterSub ? (
              <TickIcon />
            ) : (
              <span className="size-5 rounded-full border border-solid border-primary" />
            )}
            <Note
              text="Sign up for our newsletter to stay in touch."
              additionalStyling={`Poppins`}
            />
            <input
              type="checkbox"
              {...register("newsLetterSub")}
              className="hidden"
            />
          </div>

          {/* Submit Button */}
          <div className="w-full h-auto flex justify-center items-center">
            <button
              type="submit"
              className="w-fit h-[52px] cursor-pointer rounded-full border border-solid border-primary bg-primary flex justify-center items-center px-20 Poppins font-medium text-base text-black"
            >
              {formIsSubmitting ? <>Submitting...</> : <>Submit</>}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ContactForm;



// "use client";
// import { TickIcon } from "@/assets/icons";
// import Model from "@/components/Model/Model";
// import Note from "@/components/Texts/Note";
// import { zodResolver } from "@hookform/resolvers/zod";
// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// // Define the form schema for validation
// const zodSchema = z.object({
//   projectType: z.string().min(1, "Project Type is required"),
//   firstName: z.string().min(1, "First Name is required"),
//   lastName: z.string().min(1, "Last Name is required"),
//   email: z.string().min(1, "Email is required").email("Invalid email format"),
//   companyName: z.string().min(1, "Company is required"),
//   phoneNumber: z
//     .string()
//     .min(1, "Phone is required")
//     .refine((value) => /^\d+$/.test(value), {
//       message: "Phone number must contain only digits",
//     }),
//   projectDetails: z.string().min(1, "Project Details is required"),
//   budget: z.string().min(1, "Budget is required"),
//   newsLetterSub: z.boolean().default(false),
// });

// const ContactForm = ({ setIsSubmitting, setIsSubmitted, setIsError }) => {
//   // Define project types
//   const typesOfProjects = [
//     { label: "UI/UX Design", value: "uiux-design" },
//     { label: "Web Design", value: "web-design" },
//     { label: "Graphic Design", value: "graphic-design" },
//     { label: "Motion Graphic", value: "motion-graphic" },
//     { label: "App Design", value: "app-design" },
//     { label: "Webflow Development", value: "webflow-development" },
//     { label: "Other", value: "other" },
//   ];

//   // Define budget options
//   const budgetList = [
//     { label: "Less than $20k", value: "less-than-$20k" },
//     { label: "$20k - $50k", value: "$20k-$50k" },
//     { label: "$50k - $75k", value: "$50k-$75k" },
//     { label: "$75k - $100k", value: "$75k-$100k" },
//     { label: "$100k+", value: "$100k+" },
//   ];

//   // Define input fields for mapping
//   const inputFields = [
//     { name: "firstName", placeholder: "First Name", type: "text" },
//     { name: "lastName", placeholder: "Last Name", type: "text" },
//     { name: "email", placeholder: "Email Address", type: "text" },
//     { name: "phoneNumber", placeholder: "Phone Number", type: "tel" },
//     { name: "companyName", placeholder: "Company Name", type: "text" },
//   ];

//   // Initialize React Hook Form
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm({
//     resolver: zodResolver(zodSchema),
//     defaultValues: {
//       projectType: "uiux-design", // Set default values
//       firstName: "",
//       lastName: "",
//       email: "",
//       companyName: "",
//       phoneNumber: "",
//       projectDetails: "",
//       budget: "less-than-$20k",
//       newsLetterSub: false,
//     },
//   });

//   // Watch form values
//   const watchProjectType = watch("projectType");
//   const watchBudget = watch("budget");
//   const watchNewsLetterSub = watch("newsLetterSub");

//   // Form submission handler
//   const onSubmit = async (data) => {
//     const finalData = await data;
//     console.log("Form data:", data);
//     setIsSubmitting(true);
//     try {
//       const res = await fetch("/api/contact-us", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(finalData),
//       });

//       const responseData = await res.json();
//       console.log("respone:", res);
//       if (res.ok) {
//         setIsSubmitting(false);
//         setIsSubmitted(true);
//         reset(); // Reset form after successful submission
//       } else {
//         setIsSubmitted(false);
//         setIsSubmitting(false);
//         setIsError(true);
//       }
//     } catch (error) {
//       setIsSubmitted(false);
//       setIsSubmitting(false);
//       setIsError(true);
//     }
//   };

//   // Handler for project type selection
//   const handleProjectTypeChange = (value) => {
//     setValue("projectType", value, { shouldValidate: true });
//   };

//   // Handler for budget selection
//   const handleBudgetChange = (value) => {
//     setValue("budget", value, { shouldValidate: true });
//   };

//   // Handler for newsletter subscription
//   const handleNewsletterChange = () => {
//     setValue("newsLetterSub", !watchNewsLetterSub, { shouldValidate: true });
//   };

//   // Handler for phone number input to allow only digits
//   const handlePhoneNumberInput = (e) => {
//     const value = e.target.value;
//     if (value === "" || /^\d+$/.test(value)) {
//       setValue("phoneNumber", value, { shouldValidate: true });
//     } else {
//       e.preventDefault();
//     }
//   };

//   return (
//     <>
//       <div
//         data-aos="fade-up"
//         data-aos-delay="600"
//         className="container mx-auto h-auto rounded-[40px] backdrop-blur-[20px] border border-solid p-3 sm:p-12 border-[#FFFFFF1A]"
//       >
//         <form
//           className="w-full lg:w-[744px] mx-auto h-auto flex flex-col gap-12"
//           onSubmit={handleSubmit(onSubmit)}
//         >
//           {/* Project Type */}
//           <div className="w-full h-auto flex flex-col gap-6">
//             <p className="font-medium text-center sm:text-left text-2xl text-white Poppins">
//               Project Type
//             </p>
//             <ul className="flex justify-center items-center flex-wrap gap-4">
//               {typesOfProjects.map((project, index) => (
//                 <li
//                   key={index}
//                   onClick={() => handleProjectTypeChange(project.value)}
//                   className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
//                     watchProjectType === project.value
//                       ? "bg-primary text-black"
//                       : "text-white"
//                   } transition-all duration-300 Poppins whitespace-nowrap`}
//                 >
//                   {project.label}
//                 </li>
//               ))}
//             </ul>
//             {errors.projectType && (
//               <span className="text-red-500 text-sm">
//                 {errors.projectType.message}
//               </span>
//             )}
//           </div>

//           {/* Input Fields */}
//           <div className="w-full h-auto flex flex-col gap-6">
//             {/* Map through input fields */}
//             {inputFields.map((field, index) => (
//               <div key={index} className="w-full h-auto flex flex-col gap-1">
//                 <input
//                   type={field.type}
//                   autoComplete="off"
//                   placeholder={field.placeholder}
//                   {...register(field.name)}
//                   onInput={
//                     field.name === "phoneNumber"
//                       ? handlePhoneNumberInput
//                       : undefined
//                   }
//                   className="w-full h-[45px] sm:h-[59px] py-6 px-5 border border-solid border-primary rounded-full placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white bg-transparent Poppins text-white outline-none"
//                 />
//                 {errors[field.name] && (
//                   <span className="text-red-500 text-sm pl-5">
//                     {errors[field.name].message}
//                   </span>
//                 )}
//               </div>
//             ))}

//             {/* Project Details Textarea */}
//             <div className="w-full h-auto flex flex-col gap-1 relative">
//               <textarea
//                 {...register("projectDetails")}
//                 placeholder="Project Details"
//                 className="w-full h-[245px] py-6 px-5 border border-solid border-primary rounded-[32px] placeholder:font-normal placeholder:text-sm placeholder:sm:text-base placeholder:text-white bg-transparent Poppins text-white resize-none outline-none"
//               />
//               {errors.projectDetails && (
//                 <span className="text-red-500 text-sm pl-5">
//                   {errors.projectDetails.message}
//                 </span>
//               )}
//             </div>
//           </div>

//           {/* Budget */}
//           <div className="w-full h-auto flex flex-col gap-6">
//             <p className="font-medium text-2xl text-white Poppins">Budget</p>
//             <ul className="flex justify-center items-center flex-wrap gap-4">
//               {budgetList.map((budgetOption, index) => (
//                 <li
//                   key={index}
//                   onClick={() => handleBudgetChange(budgetOption.value)}
//                   className={`w-fit h-[35px] cursor-pointer px-5 rounded-full border border-solid border-primary flex justify-center items-center font-medium text-sm sm:text-base ${
//                     watchBudget === budgetOption.value
//                       ? "bg-primary text-black"
//                       : "text-white"
//                   } transition-all duration-300 Poppins`}
//                 >
//                   {budgetOption.label}
//                 </li>
//               ))}
//             </ul>
//             {errors.budget && (
//               <span className="text-red-500 text-sm">
//                 {errors.budget.message}
//               </span>
//             )}
//           </div>

//           {/* Newsletter */}
//           <div
//             onClick={handleNewsletterChange}
//             className="w-full h-auto flex justify-start items-center gap-2.5 cursor-pointer"
//           >
//             {watchNewsLetterSub ? (
//               <TickIcon />
//             ) : (
//               <span className="size-5 rounded-full border border-solid border-primary" />
//             )}
//             <Note
//               text="Sign up for our newsletter to stay in touch."
//               additionalStyling={`Poppins`}
//             />
//             <input
//               type="checkbox"
//               {...register("newsLetterSub")}
//               className="hidden"
//             />
//           </div>

//           {/* Submit Button */}
//           <div className="w-full h-auto flex justify-center items-center">
//             <button
//               type="submit"
//               className="w-fit h-[52px] rounded-full border border-solid border-primary bg-primary flex justify-center items-center px-20 Poppins font-medium text-base text-black"
//             >
//               {isSubmitting ? <>Submitting...</> : <>Submit</>}
//             </button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// export default ContactForm;
