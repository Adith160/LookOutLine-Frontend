import { motion } from "framer-motion";
import { MultiSliderStyles } from "./Multisliderstyle";

const MultiSlider = () => {
  const words = ["Vacuum", "Sweeping", "Cleaning", "Shining", "Polishing"];

  return (
    <div className={MultiSliderStyles.main}>
      <motion.div
        className={MultiSliderStyles.motion}
        style={{
            color: 'transparent',
            WebkitTextStroke: '1px gray',
          }}
        animate={{ x: ["0%", "-45%"] }} 
        transition={{
          ease: "linear",
          duration: 100, 
          repeat: Infinity, 
        }}
      >
        {/* Duplicating words to ensure the continuous loop */}
        <div className={MultiSliderStyles.loop}>
          {words.concat(words).map((word, index) => (
            <span key={index} className={MultiSliderStyles.words}>
              ✨ {word} ✨
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MultiSlider;
