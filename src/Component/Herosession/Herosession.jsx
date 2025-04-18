// import React, { useEffect, useState } from 'react';
// import AwesomeSlider from 'react-awesome-slider';
// import withAutoplay from 'react-awesome-slider/dist/autoplay';
// import 'react-awesome-slider/dist/styles.css';
// import '../Herosession/Herosession.css';
// import { Link } from "react-router-dom";
// import axios from 'axios';

// const AutoplaySlider = withAutoplay(AwesomeSlider);

// const Herosession = () => {
//   const [slides, setSlides] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const response = await axios.get('https://picsum.photos/v2/list?page=1&limit=5');
//         const formattedSlides = response.data.map((item) => ({
//           id: item.id,
//           image: item.download_url,
//           description: `Photo by ${item.author}`,
//           link: '/product',
//         }));
//         setSlides(formattedSlides);
//         setLoading(false);
//       } catch (error) {
//         console.error("Failed to fetch slides:", error);
//         setLoading(false);
//       }
//     };

//     fetchSlides();
//   }, []);

//   const SkeletonSlide = () => (
//     <div className="relative bg-gray-300 animate-pulse h-[400px] rounded-lg">
//       <div className="absolute inset-0 grid px-20 py-26">
//         <div className="bg-gray-400 h-6 w-2/3 mb-4 rounded"></div>
//         <div className="bg-gray-400 h-10 w-32 rounded-full"></div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="relative -mt-5 lg:w-full p-2">
//       <div className="mx-auto max-w-7xl lg:gap-x-8 px-1">
//         <div className="flex flex-col justify-center lg:gap-x-6 py-6 xl:col-span-6">

//           {loading ? (
//             <div className="grid gap-4">
//               <SkeletonSlide />
//               <SkeletonSlide />
//               <SkeletonSlide />
//             </div>
//           ) : (
//             <AutoplaySlider
//               play={true}
//               cancelOnInteraction={false}
//               interval={60}
//             >
//               {slides.map((slide, index) => (
//                 <div key={index}>
//                   <img src={slide.image} alt={`Slide ${index + 1}`} className="object-cover h-[400px] w-full rounded-md" />
//                   <div className="absolute inset-0 grid rounded-[1vw] px-20 py-26">
//                     <h2 className="font-bold text-[#ffffff] md:text-2xl sm:text-1xl bg-black/50 p-2 rounded">{slide.description}</h2>
//                     <Link to={slide.link} className="font-bold md:text-1xl sm:text-1xl mt-4">
//                       <button className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-full cursor-pointer">
//                         Buy Now
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </AutoplaySlider>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Herosession;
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
    <div className="absolute inset-0 grid rounded-[1vw] px-20 py-26  top-[12rem] justify-end">
        {/* <h2 className="font-bold text-[#838786] md:text-2xl sm:text-1xl">{slides.description}</h2> */}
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

