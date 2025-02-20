import React from 'react'
import Herosession from '../../Component/Herosession/Herosession'
import Cards from '../../Component/Cards/Cards'
import Multislider from '../../Component/Multislider/Multislider'
import Service from '../../Component/Service/Service'
import TestimonialSlider from '../../Component/Testimonial/Testimonial'

const Home = () => {
  return (
    <div>
        <Herosession/>
        <Cards/>
        <Multislider/>
        <Service/>
        <TestimonialSlider/>
    </div>
  )
}

export default Home