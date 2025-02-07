import React from 'react'
import Navbar from '../Navbar/Navbar'
import Cancel from './Cancel/Cancel'
import Footer from '../Footer/Footer'

const Cancelpage = () => {
  return (
    <div className='xl:mx-[3.7rem] md-mx-[2.7rem]'>
    <Navbar/>
    <Cancel/>
    <Footer/>
    </div>
  )
}

export default Cancelpage