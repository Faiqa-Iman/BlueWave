import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Technology from "./components/technologies_home";
import "./components/technologies_home.css";
import Service from "./components/services_home";
import "./components/services_home.css";
import Project from "./components/projects_home";
import "./components/projects_home.css";
import { Link } from 'react-router-dom';
import { handleImageError } from './utils/imageHandler';
import sdlcDiagram from "./assets/sdlc.svg";
import "./home.css";



export const Home = () => {

  useEffect(() => {
    document.title = "BlueWave | Home";
  }, []);

const technologiesList = [
  {
    name: "HTML5",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JS",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Node.js",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Python",
    imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
];

const servicesList = [
  {
    name: "Web App Development",
    imgSrc: "https://cdn-icons-png.flaticon.com/512/8097/8097670.png",
    description: "We craft bespoke web applications and scalable systems tailored to your needs."
  },
  {
    name: "UI/UX Designing",
    imgSrc: "https://cdn-icons-png.flaticon.com/512/8096/8096403.png",
    description: "Intuitive, visually appealing interfaces that engage users across all platforms."
  },
  {
    name: "Artificial Intelligence",
    imgSrc: "https://cdn-icons-png.flaticon.com/512/8099/8099005.png",
    description: "We harness AI to drive innovation, from ML and NLP to predictive analytics."
  }
];

const projectsList = [
  { name: "Bluewave Dashboard", 
  description: "Modern analytics dashboard for enterprise insights.", 
  imgSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80" 
  },
  { name: "AI Chat Assistant",
  description: "Smart chatbot that automates customer support.",
  imgSrc: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80"
  },
  { name: "E-Commerce Platform",
  description: "Real-time inventory management with secure checkout.",
  imgSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
  }
];
  useEffect(() => {
        document.title = "BlueWave | Home";
    }, []);
  return (
    <>
   
    <link rel="icon" type="image/svg+xml" href="/logo.svg"></link>
    <header className="hero container-fluid text-center text-lg-start py-5 mt-5">
    <div className="container d-flex flex-column flex-lg-row align-items-center justify-content-between">
      <div className="hero-text col-lg-6">
        <h1 className="fw-bold mb-3">
          Empowering Businesses with <br />
          <span className="text-primary">Intelligent Software & AI</span>
        </h1>
        <p className="text-muted">
          We transform your ideas into scalable, future-ready digital products enhanced with<br></br> AI and automation.
        </p>
        <a href="/Contact/contact.html" className="btn btn-primary home-btn mt-3 px-4">Get In Touch</a>
      </div>
      <div className="col-lg-5 mt-4 mt-lg-0">
        <img className="img-fluid rounded" onError={handleImageError} src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" alt="Header" />
      </div>
    </div>
  </header>


    {/* SDLC Section */}
    <section className="container my-5 py-4">
    <div className="row align-items-center g-4">
      <div className="col-lg-6 text-center">
        <img onError={handleImageError} src={sdlcDiagram} className="img-fluid" alt="SDLC diagram" />
      </div>
      <div className="col-lg-6 sdlc-text">
        <h2 className="fw-bold">Our Software Development <span className="text-primary">Life Cycle</span></h2>
        <p>We follow a structured and transparent SDLC approach to ensure high-quality, efficient, and scalable software solutions.</p>
        <ul className="list-unstyled">
          <li>Understanding business objectives and defining requirements.</li>
          <li>Creating a detailed roadmap and strategy.</li>
          <li>Designing UI/UX and architecture for performance.</li>
          <li>Developing scalable and secure software.</li>
          <li>Rigorous QA for functionality and bug-free experience.</li>
          <li>Seamless deployment and configuration.</li>
          <li>Ongoing support and improvements.</li>
        </ul>
      </div>
    </div>
  </section>

   <section id="technologies" className="bg-light py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Technologies</h2>
        <p className="text-muted mb-4">
          The technology stack we use to build optimal software solutions.
        </p>
        <div className="row g-4 justify-content-center">
          {technologiesList.map((tech, index) => (
            <Technology key={index} imgSrc={tech.imgSrc} name={tech.name} />
          ))}
        </div>
      </div>
    </section>
    <section className="container py-5">
    <div className ="text-center mb-5">
    <h2 className ="fw-bold">Our Services</h2>
    <p className="text-muted">Discover services designed to help your business grow and succeed.</p>
  </div>
 
 <div className="row g-4">
  {servicesList.map((service,index) => (
    <Service key={index} 
    imgsrc = {service.imgSrc} name={service.name} description={service.description} />
    ))
    }
  </div>  
  <div className="text-center mt-4">
    <Link to="/services" className="btn btn-outline-primary home-btn-outline">View Services</Link>
  </div>     
  </section>

  <section className="bg-light py-5">
    <div className="container text-center">
      <h2 className="fw-bold mb-3">Our Projects</h2>
      <p className="text-muted mb-4">A detailed review of BlueWave projects</p>
      <div className="row g-4">
        {projectsList.map((project, index) => (
          <Project key={index} imgSrc={project.imgSrc} name={project.name} description={project.description} />
        ))}
      </div>
      <div className="text-center mt-4">
          <Link to="/projects" className="btn btn-outline-primary home-btn-outline">View Projects</Link>
      </div>
    </div>
  </section>

    <section className="container text-center py-5">
    <h2 className="fw-bold">Get In Touch</h2>
    <p className="text-muted">Subscribe to get the latest updates.</p>
    <form className="d-flex flex-column flex-sm-row justify-content-center mt-3">
      <input type="email" className="form-control w-auto me-sm-2 mb-2 mb-sm-0" placeholder="Enter your email" />
      <button className="btn btn-primary home-btn" type="submit">Send</button>
    </form>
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

  
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

    </>
  )
}

export default Home;
