import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import logo from "../../assets/images/logo.png";
import { FooterStyles } from "./FooterStyle";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={FooterStyles.FooterMain}>
    <div className={FooterStyles.Footer1}>
      
      {/* Left Section: Logo & Social Icons */}
      <div className={FooterStyles.logo}>
        <a href="/">
          <img src={logo} alt="Logo" className={FooterStyles.Img} />
        </a>
        <div className={FooterStyles.icons}>
          <FaFacebook className={FooterStyles.facebook} />
          <FaTwitter className={FooterStyles.twitter} />
          <FaInstagram className={FooterStyles.instagram} />
          <FaLinkedin className={FooterStyles.linedIn} />
        </div>
      </div>

      {/* Right Section: Newsletter & Info */}
      <div className={FooterStyles.rightsection}>
        
        {/* Newsletter Subscription */}
        <div className={FooterStyles.Newsletter}>
          <div>
            <h3 className={FooterStyles.Subscribe}>Subscribe to our</h3>
            <h3 className={FooterStyles.oursnews}>Newsletter</h3>
          </div>
          <div className={FooterStyles.emailbox}>
            <input
              type="email"
              placeholder="Enter your email"
              className={FooterStyles.email}
            />
            <a href="/subscribe">
              <button className={FooterStyles.button}>
                Subscribe Now 
              </button>
            </a>
          </div>
        </div>

        {/* Divider */}
        <hr className={FooterStyles.Divider}/>

        {/* Bottom Section: Links, Working Hours, Contact */}
        <div className={FooterStyles.Bottom}>
          
          {/* Useful Links */}
          <div>
            <h4 className={FooterStyles.UsefullLinksText}>Useful Links</h4>
            <div className={FooterStyles.Usefulllinkgrid}>
              <ul className={FooterStyles.Links}>
                <li><a href="#" className={FooterStyles.Home}>Home</a></li>
                <li><a href="#" className={FooterStyles.About}>About</a></li>
                <li><a href="#" className={FooterStyles.Service}>Services</a></li>
              </ul>
              <ul className={FooterStyles.Links1}>
                <li><a href="#" className={FooterStyles.Pricing}>Products</a></li>
                <li><Link to="/cancel" className={FooterStyles.Blog}>Cancellation</Link></li>
                <li><a href="#" className={FooterStyles.Contact}>Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Working Time */}
          <div>
            <h4 className={FooterStyles.WorkingTime}>Working Time</h4>
            <p>Mon - Fri: 9.00am - 5.00pm</p>
            <p>Saturday: 10.00am - 6.00pm</p>
            <p>Sunday: Closed</p>
          </div>

          {/* Say Hello */}
          <div>
            <h4 className={FooterStyles.SayHello}>Say Hello</h4>
            <p className={FooterStyles.number}>+91 8088001088</p>
            <p>info@lookoutline.com</p>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Divider & Copyright */}
    <div className={FooterStyles.copyright}>
      <p>Copyright &copy; 2024 LookOutLine. All rights reserved.</p>
    </div>

    {/* Scroll to Top Button */}
    <button 
      className={FooterStyles.Scrollup}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ▲
    </button>
  </footer>
  )
}

export default Footer