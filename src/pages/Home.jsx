import React from 'react'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Work from '../sections/Work'
import Services from '../sections/Services'
import Pricing from '../sections/Pricing'


const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <div className="rounded-tl-[60px] rounded-tr-[60px] relative z-10 overflow-hidden">
        <Services />
      </div>
      <Pricing />
    </>
  )
}

export default Home
