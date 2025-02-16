import React, { useState, useEffect, useRef } from "react";
import { MoveRight } from 'lucide-react';
import { cardStyles } from "../Cards/cardStyles";


const Cards = () => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            let start = 1;
            let end = 520;
            let duration = 5000;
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
      <div className={cardStyles.FlexMain}>
        <div className={cardStyles.Flex1}>
          {/* First Box - Cleaning Services */}
          <div className={cardStyles.FirstrectangleBox}>
            <img 
              src="https://iindia.hik-connect.com/views/login/child/attendance/img/img_right.ddbd9252.webp"
              alt="Cleaning Service" 
              className={cardStyles.Firstimg}
            />
            <div className={cardStyles.divmain}>
              <div className={cardStyles.div1}>
                <span className={cardStyles.freeservices}>
                  FREE SERVICES
                </span>
                <div>
                  <h3 className={cardStyles.cleaningneeds}>
                    Free Evaluation Of Your<br />Cleaning Needs
                  </h3>
                </div>
              </div>
            </div>
          </div>
  
          {/* Middle Counter Box */}
          <div 
            ref={counterRef}
            className={cardStyles.midmain}
          >
            <div className={cardStyles.square}>
              <span className={cardStyles.styles} style={{
                color: 'transparent',
                WebkitTextStroke: '2px white'
              }}>
                {count}
                <span className="text-navy-900">+</span>
              </span>
            </div>
            <p className={cardStyles.proffesional}>
              Professional and Experienced staff ready to help you
            </p>
          </div>
  
          {/* Last Box - Booking Service */}
          <div className={cardStyles.lastmainbox}>
            <img 
              src="https://iindia.hik-connect.com/views/login/child/attendance/img/img_access.68882931.webp"
              alt="Booking Service" 
              className={cardStyles.lastimg}
            />
            <div className={cardStyles.divlastmain}>
              <div className={cardStyles.div2}>
                <h2 className={cardStyles.easybooking}>
                  Easy Booking &<br />Fast Communication
                </h2>
                <button className={cardStyles.btn}>
                  Book Now
                  <MoveRight className={cardStyles.icon} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  export default Cards;