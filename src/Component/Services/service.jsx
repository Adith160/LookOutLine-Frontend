import React, { useState, useEffect, useRef } from "react";
import { ServiceStyles } from "./serviceStyle";
import service from "../../assets/images/service.jpg";
import service1 from "../../assets/images/service1.jpg";

const Service = () => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 1;
          let end = 520;
          let duration = 2000; // Animation duration in ms
          let increment = Math.ceil(end / (duration / 50));

          const counter = setInterval(() => {
            start += increment;
            if (start > end) {
              start = end;
              clearInterval(counter);
            }
            setCount(start);
          }, 50);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={ServiceStyles.FlexMain}>
      {/* First Rectangle Box */}
      <div className={ServiceStyles.FirstrectangleBox}>
        <img src={service} alt="Service" className={ServiceStyles.Firstimg} />
        <div className={ServiceStyles.Firsttext}>
          {/* FREE SERVICES (Top-Left) */}
          <span className={ServiceStyles.Toplefttext}>
            FREE SERVICES
          </span> 
          {/* Free Evaluation (Bottom-Left) */}
          <h2 className={ServiceStyles.evaluation}>
            Free Evaluation Of Your Needs
          </h2>
        </div>
      </div>

      {/* Middle Square Box with Animated Counter */}
      <div
        ref={counterRef}
        className={ServiceStyles.Middlesquare}
      >
        {/* Animated Transparent Number */}
        <h2 className={ServiceStyles.Animated}
        style={{
          color: 'transparent',
          WebkitTextStroke: '1px white',
        }}>
          <span>{count}</span>
          <span className={ServiceStyles.textsquare}>+</span>
        </h2>
        <p className={ServiceStyles.Proffesional}>
          Professional and Experienced staff ready to help you
        </p>
      </div>

      {/* Last Rectangle Box */}
      <div className={ServiceStyles.secondrectangle}>
        <img src={service1} alt="Booking Service" className={ServiceStyles.secondimg}/>
        <div className={ServiceStyles.secondtext}>
          <div>
            <h2 className={ServiceStyles.easybooking}>Easy Booking & Fast<br/> Communication</h2>
          
          </div>
          <button className={ServiceStyles.Button}>
            Book Now →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Service;
