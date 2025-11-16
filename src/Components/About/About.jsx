import React from 'react';
import './About.css';
import ProfileImg from '../../assets/profile.jpg';

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about_container">
        <div className="about_header">
          <h1>About me</h1>
          <div className="decorative_line"></div>
        </div>
        
        <div className="about_content">
          <div className="about_image">
            <img src={ProfileImg} alt="Sebin profile" />
          </div>
          
          <div className="about_info">
            <div className="about_bio">
              <p>Hello! I'm Sebin, your go-to website developer when it comes to creating sites that aren't just functional but visually striking. Skilled in an array of tech including JavaScript, Bootstrap, and more, I specialize in developing seamless experiences for users.</p>
              <p>As a final-year computer science student, I continually expand my skills to keep up with evolving tech, ensuring I bring the most current and effective practices to your projects.</p>
            </div>
            
            <div className="about_skills">
              <div className="skill_item">
                <span className="skill_name">HTML & CSS</span>
                <div className="skill_bar">
                  <div className="skill_progress" style={{width: "75%"}}></div>
                </div>
              </div>
              
              <div className="skill_item">
                <span className="skill_name">React</span>
                <div className="skill_bar">
                  <div className="skill_progress" style={{width: "70%"}}></div>
                </div>
              </div>
              
              <div className="skill_item">
                <span className="skill_name">Javascript</span>
                <div className="skill_bar">
                  <div className="skill_progress" style={{width: "50%"}}></div>
                </div>
              </div>
              
              <div className="skill_item">
                <span className="skill_name">Tailwind</span>
                <div className="skill_bar">
                  <div className="skill_progress" style={{width: "60%"}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="achievements_section">
          <div className="achievement_card">
            <h2>6</h2>
            <p>MONTHS OF EXPERIENCE</p>
          </div>
          
          <div className="achievement_card">
            <h2>6+</h2>
            <p>PROJECTS COMPLETED</p>
          </div>
          
          <div className="achievement_card">
            <h2>8+</h2>
            <p>GPA IN EACH SEM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;