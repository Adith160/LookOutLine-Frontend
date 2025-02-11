import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import Servicepage from './Servicepage/Servicepage'

const Service = () => {
  return (
    <div className='xl:mx-[3.7rem] md-mx-[2.7rem]'>
    <Navbar/>
    <Servicepage/>
    <Footer/>
    </div>
  )
}

export default Service