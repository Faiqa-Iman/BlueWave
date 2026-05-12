import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Projects_proj from "../components/projects_proj.jsx";
import { useApp } from "../context/AppContext";
import '../pages/projects.css';

export const Project = () => {
    const { cart, favorites, addToCart, addToFavorites, removeFromCart, removeFromFavorites } = useApp();

    useEffect(() => {
        document.title = "BlueWave | Projects";
    }, []);

    const projectCards = [
        {
            id: "project-bluewave-dashboard",
            imgSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80", 
            name: "BlueWave Dashboard",
            description: "A modern analytics dashboard designed for enterprise monitoring and real-time insights.",
            price: 2200
        },
        {
            id: "project-ai-chat",
            imgSrc: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
            name: "AI Chat Assistant",
            description: "Smart AI chatbot that automates customer support and improves engagement efficiency.",
            price: 1800
        },
        {
            id: "project-ecommerce",
            imgSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
            name: "E-Commerce Platform",
            description: "Scalable online store with real-time inventory management and secure checkout features.",
            price: 2000
        },
        {
            id: "project-iot-dashboard",
            imgSrc: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
            name: "IoT Dashboard",
            description: "Connected IoT devices dashboard for monitoring and automation of smart devices.",
            price: 1700
        },
        {
            id: "project-ai-analytics",
            imgSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
            name: "AI Analytics Tool",
            description: "Predictive analytics software enabling data-driven decision making for enterprises.",
            price: 1900
        },
        {
            id: "project-mobile-suite",
            imgSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
            name: "Mobile App Suite",
            description: "Suite of mobile applications providing seamless experience and cross-platform performance.",
            price: 2100
        },
        {
            id: "project-ai-crm",
            imgSrc: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1600&q=80",
            name: "AI-Powered CRM",
            description: "Customer relationship management system with AI-driven insights and automation.",
            price: 1750
        },
        {
            id: "project-elearning",
            imgSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
            name: "E-Learning Platform",
            description: "Interactive online learning platform with AI recommendations and progress tracking.",
            price: 1600
        },
        {
            id: "project-marketing-dashboard",
            imgSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
            name: "Marketing Dashboard",
            description: "Comprehensive marketing analytics platform to optimize campaigns and engagement.",
            price: 1400
        }
    ];

    const handleToggleCart = (project) => {
        const exists = cart.some((item) => item.id === project.id);
        if (exists) {
            removeFromCart(project.id);
            return;
        }
        addToCart({
            id: project.id,
            name: project.name,
            type: "Project",
            price: project.price,
        });
    };

    const handleToggleFavorite = (project) => {
        const favoriteId = `favorite-${project.id}`;
        const exists = favorites.some((item) => item.id === favoriteId);
        if (exists) {
            removeFromFavorites(favoriteId);
            return;
        }
        addToFavorites({
            id: favoriteId,
            name: project.name,
            type: "Project",
            description: project.description,
            price: project.price,
        });
    };

    return (
        <div>
            <section className="projects-hero d-flex align-items-center justify-content-center text-center text-light"
                style={{ background: 'url(https://images.unsplash.com/photo-1498050108023-c5249f4df085) center/cover no-repeat', height: '60vh', position: 'relative' }}>
                <div className="overlay position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75"></div>
                <div className="container position-relative">
                    <h1 className="fw-bold">Our <span className="text-primary">Projects</span></h1>
                    <p className="lead">A showcase of our latest projects demonstrating innovative solutions and scalable results.</p>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {projectCards.map((project, index) => {
                            const isInCart = cart.some((item) => item.id === project.id);
                            const isFavorite = favorites.some((item) => item.id === `favorite-${project.id}`);
                            return (
                                <div className="col-md-4" key={index}>
                                    <Projects_proj
                                        imgSrc={project.imgSrc}
                                        name={project.name}
                                        description={project.description}
                                        onAddToCart={() => handleToggleCart(project)}
                                        onAddToFavorites={() => handleToggleFavorite(project)}
                                        isFavorite={isFavorite}
                                        isInCart={isInCart}
                                    />
                                </div>
                            );
                        })}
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
        </div>
    );
}
export default Project;