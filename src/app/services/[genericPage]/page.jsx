"use client";
import React from "react";
import { useParams } from "next/navigation";
import PrimaryHero from "@/components/PrimaryHero";
import ImageWithText from "@/components/ImageWithText";
import OurApproach from "@/components/OurApproach";

let Service = "";

const SpecificService = () => {
  const params = useParams();
  const { genericPage } = params;
  
  switch (genericPage) {
    case "ui-ux-design":
      Service = {
      };
      break;
    case "graphics-design":
      Service = {
      };
      break;
    case "web-design":
      Service = {
      };
      break;
    case "motion-graphic":
      Service = {
      };
      break;
    case "3d-animation":
      Service = {
      };
      break;
    case "":
      Service = {
      };
      break;
    case "":
      Service = {
      };
      break;
  
    default:
      Service = {
        title: "No Service Available!",
        headingTitle: "",
        headingDescription: "",
        serviceBenefits: [{ title: "", description: "" }],
      };
      break;
  }


  return (
    <div className="w-full h-auto">
      <PrimaryHero />
      <ImageWithText />
      <OurApproach />
     </div>
  );
};

export default SpecificService;
