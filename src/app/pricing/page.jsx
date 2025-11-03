import dynamic from 'next/dynamic';
import React from 'react'

const Pricing = dynamic(()=>import('@/pages/Pricing/page'),{ssr:true})



export const metadata = {
  title: "Pricing - Design Fervor",
  description: "Powered By Design Fervor",
};
const PricingPage = () => {
  return (
    <>
      <Pricing />
    </>
  )
}

export default PricingPage
