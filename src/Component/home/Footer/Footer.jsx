import React from 'react';
import { Facebook, AtSign , Instagram, Linkedin, ArrowUp } from 'lucide-react';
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
      <a href="#" target="_blank" className={FooterStyles.facebook}>
        <Facebook size={24} />
      </a>
      <a href="#" target="_blank" className={FooterStyles.twitter}>
      <AtSign  size={24} />
      </a>
      <a href="https://www.instagram.com/look_out_line?igsh=MWtyZDc5enZtMXhkcA" target="_blank" className={FooterStyles.instagram}>
        <Instagram size={24} />
      </a>
      <a href="https://www.linkedin.com/company/look-out-line-tech-solutions-pvt-ltd/" target="_blank" className={FooterStyles.linkedIn}>
        <Linkedin size={24} />
      </a>
    </div>
  </div>


        {/* Right Section - Subscription & Links */}
        <div className={FooterStyles.rightsection}>
          {/* Newsletter Subscription */}
          <div className={FooterStyles.Newsletter}>
            <h4 className={FooterStyles.Subscribe}>
              Get in Touch<br/>With Us
            </h4>
            <div className={FooterStyles.emailbox}>
  <input
    type="email"
    placeholder="Enter your email"
    className={FooterStyles.email}
  />
  <button className={FooterStyles.button}>
    Get in touch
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
                  <li><Link to ="/" className={FooterStyles.Home}> Home </Link></li>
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
              <div className={FooterStyles.mapSection}>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.671927613375!2d77.71295137405093!3d12.992823114414714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x298e6ada58d0d08b%3A0x546911f64d2af7f4!2sLook%20Out%20Line%20Tech%20Solutions%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1742278626682!5m2!1sen!2sin"
    width="100%"
    height="200"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Ardente Office One Location"
  />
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
        <ArrowUp size={24} className="text-white" />
      </button>
    </footer>
  );
};

export default Footer;