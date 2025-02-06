import React from 'react'
import Navbar from '../Navbar/Navbar'
import Aboutpage from './Aboutpage/Aboutpage'
import Footer from '../Footer/Footer'

const About = () => {
  return (
    <div className='xl:mx-[3.7rem] md-mx-[2.7rem]'>
    <Navbar/>
    <Aboutpage/>
    <Footer/>
    </div>
  )
}

export default About