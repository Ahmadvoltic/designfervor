import dynamic from 'next/dynamic';
import React from 'react'
const PrivacyPolicy = dynamic(()=>import('@/pages/Privacy-Policy/page'),{ssr:true})


export const metadata = {
  title: "Privacy Policy - Design Tingle",
  description: "Powered By Design Tingle",
};

const PrivacyPolicyPage = () => {
  return (
    <>
      <PrivacyPolicy />
    </>
  )
}

export default PrivacyPolicyPage
