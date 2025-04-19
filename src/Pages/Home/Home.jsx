import React from 'react'
import Herosession from '../../Component/Herosession/Herosession'
import Cards from '../../Component/Cards/Cards'
import Multislider from '../../Component/Multislider/Multislider'
import MultiService from '../../Component/MultiService/MultiService.tsx'

const Home = () => {
  return (
    <div>
        <Herosession/>
        <Cards/>
        <Multislider/>
        <MultiService/>
    </div>
  )
}

export default Home