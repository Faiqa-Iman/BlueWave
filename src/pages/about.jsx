import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {Mission_about} from "../components/mission_about.jsx";
import './about.css';

export const About =() =>{

    const missionVision = [
        { title: "Our Mission", description: "To deliver innovative software solutions that empower businesses to thrive in a digital world through cutting-edge technology and exceptional service.",
            imgSrc: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
         },
        { title: "Our Vision", description: "To be a global leader in software development, recognized for transforming ideas into impactful digital experiences that drive growth and success for our clients.",
            imgSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80"
         }
    ];

    useEffect(() => {
        document.title = "BlueWave | About";
    }, []);

    return(
        <><div>
            <section className="about-hero flexbox">
                <div className="overlay"></div>
                <div className="hero-text">
                    <h1>
                        About <span className="highlight">BlueWave</span>
                    </h1>
                    <p className="sub-text">
                        We’re a technology-driven team dedicated to building intelligent,<br /> scalable,
                        and secure digital products that transform businesses.
                    </p>
                </div>
            </section>
            <section className="about-company flexbox">
                <div className="sdlc-left">
                    <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1600&q=80"
                        alt="" className="sdlc-img" />
                </div>
                <div className="sdlc-right">
                    <h2 className="primary-text">Who We <span className="highlight">Are</span></h2>
                    <p>
                        BlueWave is a forward-thinking software company that blends technology, creativity,
                        and strategy to deliver cutting-edge solutions. Our expertise spans web and mobile
                        development, AI integration, and digital transformation — helping businesses scale
                        and innovate with confidence.
                    </p>
                </div>
            </section>
            <section className="about-mission">
                <h1 className="primary-text text-center">Our <span className="highlight">Mission & Vision</span></h1>
                <div className="mission-grid">
                    {missionVision.map((item, index) => (
                        <Mission_about
                            key={index}
                            title={item.title}
                            content={item.description}
                            imgSrc={item.imgSrc} />
                    ))}
                </div>
            </section>
        </div><footer className="footer">
                <div className="footer-container">
                    <div className="footer-top">
                        <div className="footer-logo flexbox">
                            <img src="/logo.svg" alt="BlueWave logo" />
                            <h3>BlueWave</h3>
                        </div>

                        <div className="footer-services">
                            <h2>Quick Links</h2>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/services">Services</Link></li>
                                <li><Link to="/projects">Projects</Link></li>
                                <li><Link to="/about">About</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                            </ul>
                        </div>


                        <div className="footer-services">
                            <h2>Services</h2>
                            <ul>
                                <li><Link to="/services#artificial-intelligence">Artificial Intelligence</Link></li>
                                <li><Link to="/services#mobile-app-development">Mobile App Development</Link></li>
                                <li><Link to="/services#web-app-development">Web App Development</Link></li>
                                <li><Link to="/services#ui-ux-design">UI UX Design</Link></li>
                                <li><Link to="/services#staff-augmentation">Staff Augmentation</Link></li>
                                <li><Link to="/services#marketing">Marketing</Link></li>
                            </ul>
                        </div>
                    </div>

                    <p className="footer-text">© 2025 BlueWave. All Rights Reserved.</p>
                </div>
            </footer></>
    );
}                                                                                                                                                                                                                                                                  