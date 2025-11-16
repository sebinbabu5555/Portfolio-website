import React, { useRef, useState, useEffect } from 'react';
import './Navbar.css';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import menu_open from '../../assets/menu_open.svg';
import menu_close from '../../assets/menu_close.svg';

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuRef = useRef();
    const navbarRef = useRef();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
        if (!mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    const closeMenu = () => {
        setMobileMenuOpen(false);
        document.body.style.overflow = 'auto';
    };

    const handleNavClick = (section) => {
        setMenu(section);
        if (mobileMenuOpen) {
            closeMenu();
        }
    };

    return (
        <nav 
            ref={navbarRef} 
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
        >
            <div className="navbar_logo_main">
                <div className="animated_card">
                    <AnchorLink href="#home" className="nav_logo gradient-text" onClick={() => handleNavClick("home")}>
                        Sebin.
                    </AnchorLink>
                </div>
            </div>
            
            {/* Mobile menu button - Always visible on mobile */}
            <button 
                className="nav_mob_btn" 
                onClick={toggleMenu}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
            >
                {mobileMenuOpen ? (
                    <img 
                        src={menu_close} 
                        alt="Close Menu"
                        className="nav_mob_close"
                    />
                ) : (
                    <img 
                        src={menu_open} 
                        alt="Open Menu"
                        className="nav_mob_open"
                    />
                )}
            </button>
            
            <ul 
                ref={menuRef} 
                className={`nav_menu ${mobileMenuOpen ? 'active' : ''}`}
            >
                <li className={menu === "home" ? "active" : ""}>
                    <AnchorLink 
                        className='anchor_link' 
                        href='#home'
                        onClick={() => handleNavClick("home")}
                    >
                        Home
                    </AnchorLink>
                </li>
                <li className={menu === "about" ? "active" : ""}>
                    <AnchorLink 
                        className='anchor_link' 
                        offset={50} 
                        href='#about'
                        onClick={() => handleNavClick("about")}
                    >
                        About Me
                    </AnchorLink>
                </li>
                <li className={menu === "services" ? "active" : ""}>
                    <AnchorLink 
                        className='anchor_link' 
                        offset={50} 
                        href='#services'
                        onClick={() => handleNavClick("services")}
                    >
                        Services
                    </AnchorLink>
                </li>
                <li className={menu === "work" ? "active" : ""}>
                    <AnchorLink 
                        className='anchor_link' 
                        offset={50} 
                        href='#work'
                        onClick={() => handleNavClick("work")}
                    >
                        Portfolio
                    </AnchorLink>
                </li>
                <li className={menu === "contact" ? "active" : ""}>
                    <AnchorLink 
                        className='anchor_link' 
                        offset={50} 
                        href='#contact'
                        onClick={() => handleNavClick("contact")}
                    >
                        Contact
                    </AnchorLink>
                </li>
            </ul>
            <AnchorLink 
                className='nav_connect' 
                offset={50} 
                href='#contact'
                onClick={() => handleNavClick("contact")}
            >
                Connect With Me
            </AnchorLink>
        </nav>
    );
};

export default Navbar;