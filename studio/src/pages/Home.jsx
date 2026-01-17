import React from 'react'
import Hero from '../component/Hero/Hero'
import Services from '../component/Services/Services'
import Portfolio from '../component/Portfolio/Portfolio'
import About from '../component/About/About'
import Gallery from '../pages/Gallery'
import Contact from '../pages/ContactPage'
import Footer from '../component/Footer/Footer'

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Services />
      <Contact />
      <Footer />
    </>
  )
}

export default Home