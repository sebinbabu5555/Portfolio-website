import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_top">
          <div className="footer_brand">
            <div className="logo_container">
              <span className="logo_text">Sebin.</span>
            </div>
            <p className="footer_description">
              Newly minted IT professional, eager to translate academic insights into dynamic tech solutions. 
              Seeking opportunities to grow within an innovative organization that values fresh perspectives 
              on technology challenges. Passionate about diving deep into technology, discovering new tools, 
              and methodologies.
            </p>
          </div>
          
          <div className="footer_links_container">
            <div className="quick_links">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#home">Portfolio</a></li>
                <li><a href="#about">Skills</a></li>
                <li><a href="#work">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="social_connect">
              <h3>Connect</h3>
              <div className="social_icons">
                <a href="https://www.linkedin.com/in/sebinbabuchiramel" className="social_icon" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sebinbabuwork@gmail.com" className="social_icon" aria-label="Email">
                  <FaEnvelope />
                </a>
                <a href="https://github.com/sebinbabu5555" className="social_icon" aria-label="GitHub">
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer_divider"></div>
        
        <div className="footer_bottom">
          <p className="copyright">© 2025 Sebin Babu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;