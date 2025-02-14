import { motion } from "framer-motion";
import { MultiSliderStyles } from "./MultiSliderStyles";

const MultiSlider = () => {
const images = [
  "/src/assets/images/1.png",
  "/src/assets/images/2.png", 
  "/src/assets/images/3.png", 
  "/src/assets/images/4.png", 
  "/src/assets/images/5.png",
  "/src/assets/images/6.png",
  "/src/assets/images/7.png",
  "/src/assets/images/8.png"
];

return (
    <div className="relative w-full gap-10 z-1  mt-[4rem] mb-[2rem]">
    <div className="mx-auto max-w-7xl overflow-hidden">
     <div className="flex">
    <motion.div
      animate={{ x: ["0%", "-55%"] }} 
      transition={{
        ease: "linear",
        duration: 90, 
        repeat: Infinity, 
      }}
    >
      <div className={MultiSliderStyles.loop}>
        {images.concat(images).map((image, index) => (
          <img 
            key={index} 
            src={image} 
            alt={`Image ${index}`} 
            className={MultiSliderStyles.image}
          />
        ))}
      </div>
    </motion.div>
  </div>
  </div>
  </div>
);
};

export default MultiSlider;