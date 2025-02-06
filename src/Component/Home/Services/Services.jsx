import React, { useState, useEffect, useRef } from "react";
import { Servicesstyle } from "./Servicesstyle";
import service from "../../../assets/images/service.jpg";
import service1 from "../../../assets/images/service1.jpg";

const Services = () => {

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
    <div className={Servicesstyle.FlexMain}>
      
      {/* First Rectangle Box */}
      <div className={Servicesstyle.FirstrectangleBox}>
        <img src={service} alt="Service" className={Servicesstyle.Firstimg} />
        <div className={Servicesstyle.Firsttext}>
          {/* FREE SERVICES (Top-Left) */}
          <h3 className={Servicesstyle.Toplefttext}>
            FREE SERVICES
          </h3> 
          {/* Free Evaluation (Bottom-Left) */}
          <p className={Servicesstyle.evaluation}>
            Free Evaluation Of Your <br/>Needs
          </p>
        </div>
      </div>

      {/* Middle Square Box with Animated Counter */}
      <div
        ref={counterRef}
        className={Servicesstyle.Middlesquare}
      >
        {/* Animated Transparent Number */}
        <h2 className={Servicesstyle.Animated}
        style={{
          color: 'transparent',
          WebkitTextStroke: '1px white',
        }}>
          <span>{count}</span>
          <span className={Servicesstyle.textsquare}>+</span>
        </h2>
        <p className={Servicesstyle.Proffesional}>
          Professional and Experienced staff ready to help you
        </p>
      </div>

      {/* Last Rectangle Box */}
      <div className={Servicesstyle.secondrectangle}>
        <img src={service1} alt="Booking Service" className={Servicesstyle.secondimg}/>
        <div className={Servicesstyle.secondtext}>
          <div>
            <h2 className={Servicesstyle.easybooking}>Easy Booking & Fast<br/> Communication</h2>
          
          </div>       
          <button className={Servicesstyle.Button}>
            Book Now →
          </button>
        </div>
      </div>
    </div>
  )
}

export default Services