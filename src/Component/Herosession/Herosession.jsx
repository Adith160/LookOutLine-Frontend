import React from 'react';
import { slides} from '../../MockData/data';
import AwesomeSlider from 'react-awesome-slider';
import withAutoplay from 'react-awesome-slider/dist/autoplay';
import 'react-awesome-slider/dist/styles.css';
import '../Herosession/Herosession.css';
import { Link } from "react-router-dom";

const AutoplaySlider = withAutoplay(AwesomeSlider);

const Herosession = () => {
  return (
    <div className="relative -mt-5 lg:w-full p-2">
         <div className="mx-auto max-w-7xl lg:gap-x-8 px-1">
            <div className="flex flex-col justify-center lg:gap-x-6  py-6 xl:col-span-6">
            <AutoplaySlider className=""
      play={true}
      cancelOnInteraction={false}
      interval={6000}
    >
    {slides.map((slides, index) => 
  <div key={index}>
    <img src={slides.image} alt={`Slide ${index + 1}`} className="" />
    <div className="absolute inset-0 grid rounded-[1vw] px-20 py-26">
        <h2 className="font-bold text-[#838786] md:text-2xl sm:text-1xl">{slides.description}</h2>
        <Link to={slides.link} className="font-bold md:text-1xl sm:text-1xl">
        <button class="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-full cursor-pointer">
        Buy Now
        </button></Link>
    </div>
					</div>
				)}
    </AutoplaySlider>
         </div>
      </div>
  </div>
  )
}

export default Herosession