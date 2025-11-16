// Hero.jsx
import React from 'react';
import './Hero.css';
import Profile_img from '../../assets/profile_img.svg.png';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import resume from '../../assets/Sebin BAbu Resume.pdf'

const Hero = () => {
  return (
    <section id='home' className='hero'>
      <div className="hero_container">
        <div className="hero_content">
          <p className="hero_hello">Hello, I'm</p>
          <h1>Sebin <span>Babu</span></h1>
          <h2>Frontend Developer</h2>
          <p>
            I design and build exceptional digital experiences with clean, 
            efficient code. Focused on creating intuitive interfaces that 
            users love and businesses value.
          </p>
          <div className="hero_actions">
            <AnchorLink 
              href='#contact' 
              className='btn btn_primary' 
              offset={50}
            >
              Let's Connect
            </AnchorLink>
            <a 
              href={resume} 
              className='btn btn_secondary'
              download="Sebin_Babu_Resume.pdf"
            >
              Download Resume
            </a>
          </div>
        </div>
        <div className="hero_image">
          <div className="image_container">
            <img 
              src={Profile_img} 
              alt="Sebin Babu - Frontend Developer" 
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;