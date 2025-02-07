import React from "react";
import './Herosection.css';
import { slides} from '../../../MockData/data';
import AwesomeSlider from 'react-awesome-slider';
import withAutoplay from 'react-awesome-slider/dist/autoplay';
import 'react-awesome-slider/dist/styles.css';


const AutoplaySlider = withAutoplay(AwesomeSlider);

const Herosection = () => {

  return (
   <div className='herosectio h-[50vh] lg:w-[100%] '>
      <AutoplaySlider className="h-[62vh]"
      play={true}
      cancelOnInteraction={false}
      interval={6000}
    >
     {slides.map((slides, index) => 
  <div key={index}>
    <img src={slides.image} alt={`Slide ${index + 1}`} className="" />
    <div className="absolute inset-0 flex items-center justify-center bg-[#0000007d] rounded-[20px]">
        <h2 className="text-4xl font-bold text-white p-4 ">{slides.title}</h2>
    </div>
					</div>
				)}
    </AutoplaySlider>
</div>
  )
}

export default Herosection