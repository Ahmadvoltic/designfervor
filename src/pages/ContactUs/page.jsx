import GlobalSection from '@/components/GlobalSection'
import PrimaryHero from '@/components/PrimaryHero'
import React from 'react'

const ContactUs = () => {
  return (
    <div className="w-full h-auto overflow-hidden">
      <PrimaryHero
        primaryText="CONTACT US"
        primaryDesc="We’re here to help! Whether you have questions, need support, or want to collaborate, don’t hesitate to reach out. Our team is ready to assist and provide the solutions you need."
        addSection="Contact-Form"
      />
      <GlobalSection />
    </div>
  )
}

export default ContactUs
