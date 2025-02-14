import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import Herosection from './Herosection/Herosection'
import Comming from './Comming/Comming'
import Cards from './Cards/cards'
import MultiSlider from './Multislider/Multislider'

const Home = () => {
  return (
    < div className='xl:mx-[3.7rem] md-mx-[2.7rem]'>
    <Navbar/>
    <Herosection/>
    <Cards/>
    <MultiSlider/>
    <Comming/>
    <Footer/>
    </div>
  )
}

export default Home