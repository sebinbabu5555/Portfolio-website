import React from 'react';
import './Services.css';
import Services_Data from '../../assets/services_data';

const Services = () => {
  return (
    <div id='services' className='services'>
      <div className="services_header">
        <div className="services_title">
          <h1>My Services</h1>
          <div className="title_accent"></div>
        </div>
      </div>
      
      <div className="services_container">
        {Services_Data.map((service, index) => (
          <div key={index} className='service_card'>
            <div className="service_number">{service.s_no}</div>
            <h2 className="service_name">{service.s_name}</h2>
            <p className="service_description">{service.s_desc}</p>
            <div className='service_footer'>
              {/* <button className="service_button">
                <span>Read More</span>
                <svg className="arrow_icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;