import React from 'react'
import Navbar from '../../layout/Navbar'
import Hero from './home/Hero'
import NewArrivals from './home/NewArrivals'
import TestimonialsSection from './home/TestimonialsSection'
import Footer from '../../layout/Footer'

function UserHome() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <NewArrivals/>
    <TestimonialsSection/>
    <Footer/>
    </>
  )
}

export default UserHome