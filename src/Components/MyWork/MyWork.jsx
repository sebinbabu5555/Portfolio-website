import React from 'react';
import './MyWork.css';
import mywork_data from '../../assets/mywork_data';

const MyWork = () => {
    return (
        <section id="work" className="mywork">
            <div className="mywork_header">
                <div className="mywork_title">
                    <h1>My Projects</h1>
                    <div className="title_accent"></div>
                </div>
            </div>
            
            <div className="mywork_container">
                {mywork_data.map((work) => (
                    <article className="mywork_item" key={work.w_no}>
                        <img 
                            src={work.w_img} 
                            alt={work.w_name} 
                            loading="lazy"
                        />
                        <div className="work_overlay">
                            {work.buttons.map((button, btnIndex) => (
                                <a
                                    key={btnIndex}
                                    href={button.url}
                                    className={`work_button ${
                                        btnIndex === 0 ? 'btn_primary' : 'btn_secondary'
                                    }`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {button.label}
                                </a>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default MyWork;