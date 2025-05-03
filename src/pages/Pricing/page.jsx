import GlobalSection from "@/components/GlobalSection";
import PrimaryHero from "@/components/PrimaryHero";
import React from "react";

const Pricing = () => {
  return (
    <div className="w-full h-auto overflow-hidden">
      <PrimaryHero
        primaryText="PRICING"
        primaryDesc="Transparent pricing for our services, offering flexible and competitive options to suit your needs. Explore the value we bring to your project"
        addSection="Pricing"
      />
      <GlobalSection />
    </div>
  );
};

export default Pricing;
