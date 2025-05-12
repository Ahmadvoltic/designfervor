import dynamic from 'next/dynamic';
import React from 'react'

const Pricing = dynamic(()=>import('@/pages/Pricing/page'),{ssr:true})



export const metadata = {
  title: "Pricing - Design Tingle",
  description: "Powered By Design Tingle",
};
const PricingPage = () => {
  return (
    <>
      <Pricing />
    </>
  )
}

export default PricingPage
