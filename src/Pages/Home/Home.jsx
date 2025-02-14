import React from 'react'
import Herosession from '../../Component/Herosession/Herosession'
import Cards from '../../Component/Cards/Cards'
import Multislider from '../../Component/Multislider/Multislider'
import Comming from '../../Component/Comming/Comming'

const Home = () => {
  return (
    <div>
        <Herosession/>
        <Cards/>
        <Multislider/>
        <Comming/>
    </div>
  )
}

export default Home