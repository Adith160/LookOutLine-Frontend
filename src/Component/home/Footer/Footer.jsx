import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import logo from "../../../assets/images/logo.png";
import { Link } from "react-router-dom";
import { FooterStyles } from '../Footer/FooterStyles';


const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={FooterStyles.FooterMain}>
      <div className={FooterStyles.Footer1}>
  {/* Left Section - Logo & Social Links */}
  <div className={FooterStyles.leftsection}>
    <img src={logo} alt="LookOutLine" className={FooterStyles.logo}/>
    <div className={FooterStyles.icons}>
      <a href="#" className={FooterStyles.facebook}>
        <Facebook size={24} />
      </a>
      <a href="#" className={FooterStyles.twitter}>
        <Twitter size={24} />
      </a>
      <a href="https://www.instagram.com/look_out_line?igsh=MWtyZDc5enZtMXhkcA" className={FooterStyles.instagram}>
        <Instagram size={24} />
      </a>
      <a href="#" className={FooterStyles.linkedIn}>
        <Linkedin size={24} />
      </a>
    </div>
  </div>


        {/* Right Section - Subscription & Links */}
        <div className={FooterStyles.rightsection}>
          {/* Newsletter Subscription */}
          <div className={FooterStyles.Newsletter}>
            <h4 className={FooterStyles.Subscribe}>
              Subscribe to our<br/> Newsletter
            </h4>
            <div className={FooterStyles.emailbox}>
  <input
    type="email"
    placeholder="Enter your email"
    className={FooterStyles.email}
  />
  <button className={FooterStyles.button}>
    Subscribe Now
  </button>
</div>
</div>
<hr className={FooterStyles.Divider}/>

          {/* Links and Contact Information */}
          <div className={FooterStyles.Bottom}>
            {/* Useful Links */}
            <div>
              <h3 className={FooterStyles.UsefullLinksText}>Useful Links</h3>
              <div className={FooterStyles.Usefulllinkgrid}>
                <ul className="space-y-2">
                  <li><Link to ="/home" className={FooterStyles.Home}> Home </Link></li>
                  <li><Link to ="/about" className={FooterStyles.About}> About </Link></li>
                  <li><Link to ="/service" className={FooterStyles.Service}>Services</Link></li>
                </ul>
                <ul className="space-y-2">
                <li><Link to ="/product" className={FooterStyles.Product}> Products </Link></li>
                <li><Link to ="/cancel" className={FooterStyles.Cancellation}> Cancellation </Link></li>
                <li><Link to =" /" className={FooterStyles.Contact}> Contact </Link></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className={FooterStyles.SayHello}>Say Hello</h3>
              <div className="space-y-2">
                <p>+91 8089001088</p>
                <p>info@lookoutline.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className={FooterStyles.copyright}>
        <p>Copyright © 2024 LookOutLine. All rights reserved.</p>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={FooterStyles.Scrollup}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} className="text-black" />
      </button>
    </footer>
  );
};

export default Footer;