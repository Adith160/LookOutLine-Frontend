import React from 'react';
import { slides} from '../../MockData/data';
import AwesomeSlider from 'react-awesome-slider';
import withAutoplay from 'react-awesome-slider/dist/autoplay';
import 'react-awesome-slider/dist/styles.css';
import '../Herosession/Herosession.css';

const AutoplaySlider = withAutoplay(AwesomeSlider);

const Herosession = () => {
  return (
    <div className="relative -mt-5 lg:w-full p-2">
         <div className="mx-auto max-w-7xl lg:gap-x-8 px-1">
            <div className="flex flex-col justify-center lg:gap-x-6  py-6 xl:col-span-6">
            <AutoplaySlider className=""
      play={false}
      cancelOnInteraction={false}
      interval={6000}
    >
    {slides.map((slides, index) => 
  <div key={index}>
    <img src={slides.image} alt={`Slide ${index + 1}`} className="" />
    <div className="absolute inset-0 flex items-center justify-center rounded-[1vw]">
        <h2 className="font-bold text-white p-4 md:text-4xl sm:text-2xl">{slides.title}</h2>
    </div>
					</div>
				)}
    </AutoplaySlider>
         </div>
      </div>
  </div>
  )
}

export default Herosession