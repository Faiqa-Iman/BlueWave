import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/service_card";
import { useApp } from "../context/AppContext";
import "./services.css";

export default function Services() {
	const { cart, favorites, addToCart, removeFromCart, addToFavorites, removeFromFavorites } = useApp();

	useEffect(() => {
		document.title = "BlueWave | Services";
	}, []);

	const servicesData = [
		{
			id: "service-ai",
			title: "Artificial Intelligence",
			description: "Leverage cutting-edge AI solutions to automate processes, gain insights, and enhance decision-making capabilities.",
			icon: "🤖",
			price: 1200
		},
		{
			id: "service-mobile-apps",
			title: "Mobile App Development",
			description: "Build powerful, user-friendly mobile applications for iOS and Android that drive engagement and growth.",
			icon: "📱",
			price: 1800
		},
		{
			id: "service-web-apps",
			title: "Web App Development",
			description: "Create scalable, responsive web applications tailored to your business needs with modern technologies.",
			icon: "💻",
			price: 1500
		},
		{
			id: "service-uiux",
			title: "UI/UX Design",
			description: "Design intuitive, beautiful interfaces that deliver exceptional user experiences and drive conversions.",
			icon: "🎨",
			price: 900
		},
		{
			id: "service-staff-augmentation",
			title: "Staff Augmentation",
			description: "Enhance your team with skilled professionals who integrate seamlessly with your existing workflows.",
			icon: "👥",
			price: 1300
		},
		{
			id: "service-marketing",
			title: "Marketing",
			description: "Drive growth with data-driven marketing strategies that increase visibility and customer engagement.",
			icon: "📊",
			price: 800
		}
	];

	const handleToggleCart = (service) => {
		const exists = cart.some((item) => item.id === service.id);
		if (exists) {
			removeFromCart(service.id);
			return;
		}
		addToCart({
			id: service.id,
			name: service.title,
			type: "Service",
			price: service.price,
		});
	};

	const handleToggleFavorite = (service) => {
		const favoriteId = `favorite-${service.id}`;
		const exists = favorites.some((item) => item.id === favoriteId);
		if (exists) {
			removeFromFavorites(favoriteId);
			return;
		}
		addToFavorites({
			id: favoriteId,
			name: service.title,
			type: "Service",
			description: service.description,
			price: service.price,
		});
	};

	useEffect(() => {
		if (window.location.hash) {
			const id = window.location.hash.substring(1);
			setTimeout(() => {
				const element = document.getElementById(id);
				if (element) {
					element.scrollIntoView({ behavior: 'smooth', block: 'center' });
				}
			}, 100);
		}
	}, []);

	return (
		<>
			<section className="services-hero d-flex align-items-center justify-content-center text-center text-light"
				style={{ background: 'url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80) center/cover no-repeat', height: '60vh', position: 'relative' }}>
				<div className="overlay position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75"></div>
				<div className="container position-relative">
					<h1 className="fw-bold">Our <span className="text-primary">Services</span></h1>
					<p className="lead">Comprehensive solutions to transform your business with cutting-edge technology</p>
				</div>
			</section>

			<section className="py-5">
				<div className="container">
					<div className="row g-4">
						{servicesData.map((service, index) => {
							const isInCart = cart.some((item) => item.id === service.id);
							const isFavorite = favorites.some((item) => item.id === `favorite-${service.id}`);
							return (
								<div className="col-md-4" key={index} id={service.title.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')}> 
									<ServiceCard
											icon={service.icon}
											title={service.title}
											description={service.description}
											onAddToCart={() => handleToggleCart(service)}
											onAddToFavorites={() => handleToggleFavorite(service)}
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
								<li><a href="#artificial-intelligence">Artificial Intelligence</a></li>
								<li><a href="#mobile-app-development">Mobile App Development</a></li>
								<li><a href="#web-app-development">Web App Development</a></li>
								<li><a href="#ui-ux-design">UI UX Design</a></li>
								<li><a href="#staff-augmentation">Staff Augmentation</a></li>
								<li><a href="#marketing">Marketing</a></li>
							</ul>
						</div>
					</div>

					<p className="footer-text">© 2025 BlueWave. All Rights Reserved.</p>
				</div>
			</footer>
		</>
	);
}

