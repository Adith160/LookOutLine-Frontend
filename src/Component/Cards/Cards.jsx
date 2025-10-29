import React, { useState, useEffect, useRef } from "react";
import { MoveRight } from "lucide-react";
import { cardStyles } from "../Cards/cardStyles";
import { Link } from "react-router-dom";

const Cards = () => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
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
  }, [hasAnimated]);

  return (
    <div className={cardStyles.FlexMain}>
      <div className={cardStyles.Flex1}>
        {/* First Box - Cleaning Services */}
        <div className={cardStyles.FirstrectangleBox}>
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/029/624/737/small/technician-installing-cctv-camera-for-security-ai-generative-photo.jpg"
            alt="Cleaning Service"
            className={cardStyles.Firstimg}
          />
          <div className={cardStyles.divmain}>
            <div className={cardStyles.div1}>
              <span className={cardStyles.freeservices}>FREE SERVICES</span>
              <div>
                <h3 className={cardStyles.cleaningneeds}>
                  Free Evaluation Of Your
                  <br />
                  CCTV Security Needs
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Counter Box */}
        <div ref={counterRef} className={cardStyles.midmain}>
          <div className={cardStyles.square}>
            <span
              className={cardStyles.styles}
              style={{
                color: "transparent",
                WebkitTextStroke: "2px white",
              }}
            >
              {count}
              <span className="text-navy-900">+</span>
            </span>
          </div>
          <p className={cardStyles.proffesional}>
            Professional and Experienced Staff Ready to Assist You
          </p>
        </div>

        {/* Last Box - Booking Service */}
        <div className={cardStyles.lastmainbox}>
          <img
            src="https://img.freepik.com/premium-photo/booking-meeting-appointment-computer-online-digital-tablet-office-book-appointmentxa_36325-5792.jpg"
            alt="Booking Service"
            className={cardStyles.lastimg}
          />
          <div className={cardStyles.divlastmain}>
            <div className={cardStyles.div2}>
              <h2 className={cardStyles.easybooking}>
                Seamless Booking &
                <br />
                Instant Communication
              </h2>
              <Link to="/service" className={cardStyles.btn}>
                Book Now
                <MoveRight className={cardStyles.icon} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
