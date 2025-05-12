import React from 'react'

import dynamic from 'next/dynamic'

const MainHero = dynamic(()=>import('./MainHero'),{ssr:true})
const OurProcess = dynamic(()=>import('./OurProcess'),{ssr:true})
const OurWork = dynamic(()=>import('./OurWork'),{ssr:true})
const OurServices = dynamic(()=>import('./OurServices'),{ssr:true})
const Marquee = dynamic(()=>import('./Marquee'),{ssr:true})
const GlobalSection = dynamic(()=>import('@/components/GlobalSection'),{ssr:true})
const OurPortfolio = dynamic(()=>import('@/components/OurPortfolio'),{ssr:true})


const Home = () => {
  return (
    <div>
      <MainHero/>
      <Marquee/>
      <OurServices/>
      <OurWork/>
      <OurProcess/>
      <OurPortfolio />
      <GlobalSection/>
    </div>
  )
}

export default Home
