import React from 'react'
import Herosession from '../../Component/Herosession/Herosession'
import Cards from '../../Component/Cards/Cards'
import Multislider from '../../Component/Multislider/Multislider'
import Service from '../../Component/Service/Service'

const Home = () => {
  return (
    <div>
        <Herosession/>
        <Cards/>
        <Multislider/>
        <Service/>
    </div>
  )
}

export default Home