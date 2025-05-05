import React from 'react'
import OurProcess from './OurProcess'
import OurWork from './OurWork'
import OurServices from './OurServices'
import Marquee from './Marquee'
import MainHero from './MainHero'
import GlobalSection from '@/components/GlobalSection'
import OurPortfolio from '@/components/OurPortfolio'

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
