// import { motion } from "framer-motion";
// import { MultiSliderStyles } from "./MultiSliderStyles";

// const MultiSlider = () => {
// const images = [
//   "/src/assets/images/1.png",
//   "/src/assets/images/2.png", 
//   "/src/assets/images/3.png", 
//   "/src/assets/images/4.png", 
//   "/src/assets/images/5.png",
//   "/src/assets/images/6.png",
//   "/src/assets/images/7.png",
//   "/src/assets/images/8.png"
// ];

// return (
//     <div className="relative w-full gap-10 z-1  mt-[4rem] mb-[2rem]">
//     <div className="mx-auto max-w-7xl overflow-hidden">
//      <div className="flex">
//     <motion.div
//       animate={{ x: ["0%", "-55%"] }} 
//       transition={{
//         ease: "linear",
//         duration: 90, 
//         repeat: Infinity, 
//       }}
//     >
//       <div className={MultiSliderStyles.loop}>
//         {images.concat(images).map((image, index) => (
//           <img 
//             key={index} 
//             src={image} 
//             alt={`Image ${index}`} 
//             className={MultiSliderStyles.image}
//           />
//         ))}
//       </div>
//     </motion.div>
//   </div>
//   </div>
//   </div>
// );
// };

// export default MultiSlider;

import { useEffect, useRef } from "react";
import brand1 from "../../assets/images/brand/brand1.png";
import brand2 from "../../assets/images/brand/brand2.png";
import brand3 from "../../assets/images/brand/brand3.png";
import brand4 from "../../assets/images/brand/brand4.png";
import brand5 from "../../assets/images/brand/brand5.png";
import brand6 from "../../assets/images/brand/brand6.png";
import brand7 from "../../assets/images/brand/brand7.png";
import brand8 from "../../assets/images/brand/brand8.png";

const brands = [
  { name: "brand1", image: brand1 },
  { name: "brand2", image: brand2 },
  { name: "brand3", image: brand3 },
  { name: "brand4", image: brand4 },
  { name: "brand5", image: brand5 },
  { name: "brand6", image: brand6 },
  { name: "brand7", image: brand7 },
  { name: "brand8", image: brand8 },
];

const MultiSlider = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let animationFrameId;

    const scroll = () => {
      if (slider) {
        slider.scrollLeft += 0.5;

        // Reset if we've scrolled through half the duplicated list
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    scroll();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="relative gap-10 z-1 mx-auto mt-[4rem] mb-[2rem] px-1">
      <div
        ref={sliderRef}
        className="flex overflow-hidden whitespace-nowrap mx-auto max-w-7xl"
      >
        {[...brands, ...brands].map((brand, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[250px] h-[44px] rounded-lg overflow-hidden mx-2"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="w-full h-[44px] object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiSlider;
