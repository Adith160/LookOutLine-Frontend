import { motion } from "framer-motion";
import { MultiSliderStyles } from "./Multisliderstyle";

const MultiSlider = () => {
const images = [
  "/src/assets/images/hikvision.png",
  "/src/assets/images/CP.png", 
  "/src/assets/images/erd.webp", 
  "/src/assets/images/erviz.png", 
  "/src/assets/images/toshibha.png",
  "/src/assets/images/seagate.png",
  "/src/assets/images/essl.png",
  "/src/assets/images/wd.png"
];

return (
  <div className={MultiSliderStyles.main}>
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
);
};

export default MultiSlider;
