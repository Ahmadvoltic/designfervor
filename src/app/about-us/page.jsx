import React from 'react'
import dynamic from 'next/dynamic';
const AboutUs = dynamic(()=>import('@/pages/AboutUs/page'),{ssr:true})

export const metadata = {
  title: "About us - Design Fervor",
  description: "Powered By Design Fervor",
};


const AboutPage = () => {
  return (
    <>
      <AboutUs />
    </>
  )
}

export default AboutPage
