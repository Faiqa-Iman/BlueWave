import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./contact.css";

export const Contact = () => {
    useEffect(() => {
        document.title = "BlueWave | Contact";
    }, []);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for contacting us! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <>
            <section className="contact-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="contact-form-card">
                                <h2 className="text-center mb-4">Contact <span className="text-primary">Us</span></h2>
                                <p className="text-center text-muted mb-5">We'd love to hear from you. Let's discuss your project.</p>
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            name="name"
                                            placeholder="Your Name" 
                                            value={formData.name}
                                            onChange={handleChange}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <input 
                                            type="email" 
                                            className="form-control" 
                                            name="email"
                                            placeholder="Your Email" 
                                            value={formData.email}
                                            onChange={handleChange}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            name="subject"
                                            placeholder="Subject" 
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required 
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <textarea 
                                            className="form-control" 
                                            name="message"
                                            rows="5" 
                                            placeholder="Your Message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <div className="text-center">
                                        <button type="submit" className="btn btn-primary btn-lg px-5">Send Message</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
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
            </footer>
        </>
    );
};

export default Contact;
