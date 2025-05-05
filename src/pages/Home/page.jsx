import React from 'react'
import OurProcess from './OurProcess'
import OurWork from './OurWork'
import OurServices from './OurServices'
import Marquee from './Marquee'
import MainHero from './MainHero'

const Home = () => {
  return (
    <div>
      <MainHero/>
      <Marquee/>
      <OurServices/>
      <OurWork/>
      <OurProcess/>
    </div>
  )
}

export default Home
