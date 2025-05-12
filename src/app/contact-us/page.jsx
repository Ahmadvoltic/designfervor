import dynamic from 'next/dynamic';
import React from 'react'
const ContactUs  = dynamic(()=>import('@/pages/ContactUs/page'),{ssr:true})

export const metadata = {
  title: "Contact us - Design Tingle",
  description: "Powered By Design Tingle",
};

const ContactPage = () => {
  return (
    <>
      <ContactUs />
    </>
  )
}

export default ContactPage
