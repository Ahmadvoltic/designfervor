import React from 'react'
import dynamic from 'next/dynamic';
const AboutUs = dynamic(()=>import('@/pages/AboutUs/page'),{ssr:true})

export const metadata = {
  title: "About us - Design Tingle",
  description: "Powered By Design Tingle",
};


const AboutPage = () => {
  return (
    <>
      <AboutUs />
    </>
  )
}

export default AboutPage
