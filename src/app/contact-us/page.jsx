import dynamic from 'next/dynamic';
import React from 'react'
const ContactUs  = dynamic(()=>import('@/pages/ContactUs/page'),{ssr:true})

export const metadata = {
  title: "Contact us - Design Fervor",
  description: "Powered By Design Fervor",
};

const ContactPage = () => {
  return (
    <>
      <ContactUs />
    </>
  )
}

export default ContactPage
