import dynamic from 'next/dynamic';
import React from 'react'
const PrivacyPolicy = dynamic(()=>import('@/pages/Privacy-Policy/page'),{ssr:true})


export const metadata = {
  title: "Privacy Policy - Design Fervor",
  description: "Powered By Design Fervor",
};

const PrivacyPolicyPage = () => {
  return (
    <>
      <PrivacyPolicy />
    </>
  )
}

export default PrivacyPolicyPage
