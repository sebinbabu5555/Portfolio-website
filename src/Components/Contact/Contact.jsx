import React from 'react'
import './Contact.css'
import location_icon from '../../assets/location_icon.svg'
import mail_icon from '../../assets/mail_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
    
        formData.append("access_key", "c632d6df-eee6-42b4-a8b3-37ab3434f0d6");
    
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);
    
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: json
        }).then((res) => res.json());
    
        if (res.success) {
          alert(res.message);
        }
      };

    
  return (
    <section id='contact' className='contact'>
        <div className="contact_container">
            <div className="contact_header">
                <div className="contact_title">
                    <h1>Get In Touch</h1>
                    <div className="title_accent"></div>
                </div>
            </div>
            <div className="contact_section">
                <div className="contact_left">
                    <h1>Let's Connect</h1>
                    <p>I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
                    <div className="contact_details">
                        <div className="contact_detail">
                            <img src={mail_icon} alt="Mail Icon" />
                            <p>sebinbabuwork@gmail.com</p>
                        </div>
                        <div className="contact_detail">
                            <img src={call_icon} alt="Call Icon" />
                            <p>+91 9188547941</p>
                        </div>
                        <div className="contact_detail">
                            <img src={location_icon} alt="Location Icon" />
                            <p>Angamaly, Ernakulam, Kerala</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact_right">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" id="name" placeholder='Enter your name' name='name' required/>
                    <label htmlFor="email">Your Email</label>
                    <input type="email" id="email" placeholder='Enter your email' name='email' required/>
                    <label htmlFor="message">Write your message here</label>
                    <textarea id="message" name="message" rows="8" placeholder='Enter your message' required></textarea>
                    <button type='submit' className='btn btn_primary contact_submit'>Submit now</button>
                </form>
            </div>
        </div>
    </section>
  )
}

export default Contact