import GlobalSection from '@/components/GlobalSection'
import PrimaryHero from '@/components/PrimaryHero'
import React from 'react'
import OurAgency from './OurAgency'
import GlobalReach from './GlobalReach'
import WhyChooseUs from './WhyChooseUs'

const AboutUs = () => {
  return (
    <div className="w-full h-auto overflow-hidden">
      <PrimaryHero
        primaryText="ABOUT US"
        primaryDesc="We can help you channel your potential implementing your idea. We take care of all your needs, crafting specific and targeted solutions."
      />
      <OurAgency />
      <GlobalReach />
      <WhyChooseUs />
      <GlobalSection />
    </div>
  )
}

export default AboutUs
