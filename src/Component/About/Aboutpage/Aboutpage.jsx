import React from 'react';
import { FaShieldAlt, FaUsers, FaDollarSign, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";
import { aboutStyles } from './aboutstyle';


const Aboutpage = () => {
  return (
    <div className={aboutStyles.main}>
      <motion.h2 
        className={aboutStyles.aboutus}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        About Us
      </motion.h2>
      
      <div className={aboutStyles.gridmain}>
        {/* "Who We Are" section */}
        <motion.div 
          className={aboutStyles.whoarewemain}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ minHeight: "200px" }} 
        >
          <h3 className={aboutStyles.whoarewe}>Who We Are</h3>
          <p className={aboutStyles.desc}>At Look Out Line, we are a dynamic startup dedicated to providing high-quality CCTV products and services. With a passion for security and innovation, our team is committed to delivering reliable surveillance solutions to homes, businesses, and organizations.</p>
        </motion.div>

        {/* "Our Mission" section */}
        <motion.div 
          className={aboutStyles.missionmain}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ minHeight: "200px" }} 
        >
          <h3 className={aboutStyles.mission}>Our Mission</h3>
          <p className={aboutStyles.desc}>Our mission is to enhance safety and security by offering cutting-edge CCTV products and professional installation services. We strive to build trust with our customers by ensuring top-tier quality, affordability, and excellent customer support.
          </p>
        </motion.div>
      </div>
      
      <h3 className={aboutStyles.wtweoffer}>What We Offer</h3>
      <div className={aboutStyles.grid1}>
        {[ 
          { title: "High-definition security cameras", icon: <FaShieldAlt /> },
          { title: "Custom surveillance system installations", icon: <FaUsers /> },
          { title: "Maintenance and support services", icon: <FaDollarSign /> },
          { title: "Smart monitoring solutions for residential and commercial use", icon: <FaHeadset /> }
        ].map((item, index) => (
          <div key={index} className={aboutStyles.item}>
            <motion.div className={aboutStyles.icons} whileHover={{ scale: 1.2 }}>
              {item.icon}
            </motion.div>
            <div className={aboutStyles.text}>
              <h4 className={aboutStyles.title}>{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
      
      <h3 className={aboutStyles.whychoose}>Why Choose Us?</h3>
      <div className={aboutStyles.grid2}>
        {[ 
          { title: "Industry Expertise", desc: "Our team consists of experienced professionals dedicated to providing top-tier security solutions." },
          { title: "Customer-Centric Approach", desc: "We prioritize your security needs and customize our services accordingly." },
          { title: "Affordable & Reliable", desc: "Our products and services are competitively priced without compromising quality." },
          { title: "24/7 Support", desc: "Our customer support team is available round the clock to assist with any concerns or inquiries." }
        ].map((item, index) => (
          <div key={index} className={aboutStyles.industry}>
            <div>
              <h4 className={aboutStyles.industrytitle}>{item.title}</h4>
              <p className={aboutStyles.industrydesc}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h1 className={aboutStyles.commintment}>Our Commitment</h1>
        <p className='text-lg '>At Look Out Line, we are committed to delivering security solutions you can trust. We believe in transparency, innovation, and customer satisfaction, ensuring that every client receives the best protection for their property.</p>
      </div>

      <motion.div 
        className={aboutStyles.commit}
        whileHover={{ scale: 1.05 }}
      >
        <h3 className={aboutStyles.getintouch}>Get in Touch</h3>
        <p>Email us at <a href="mailto:support@lookoutline.com" className="underline">support@lookoutline.com</a></p>
        <p>Call us at <a href="tel:+918088001088" className="underline">+91 8088001088</a></p>
      </motion.div>
    </div>
  );
}

export default Aboutpage;
