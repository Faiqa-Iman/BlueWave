import React, { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import "./navbar.css";

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();
    const { cart, favorites } = useApp();
    
    // Calculate total items in cart
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const favCount = favorites.length;

    return (
        <header className="app-navbar">
            <nav className="nav-container">
                <NavLink
                    to="/"
                    className={`brand${pathname === "/cart" ? " active" : ""}`}
                    onClick={() => setIsOpen(false)}
                >
                    <img src="/logo.svg" alt="BlueWave logo" className="brand-logo" />
                    <span>BlueWave</span>
                </NavLink>

                <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
                    <i className={`fas fa-${isOpen ? "times" : "bars"}`}></i>
                </div>

                <ul className={`nav-links ${isOpen ? "active" : ""}`}>
                    <li>
                        <NavLink to="/" end className={linkClass} onClick={() => setIsOpen(false)}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/services" className={linkClass} onClick={() => setIsOpen(false)}>
                            Services
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/projects" className={linkClass} onClick={() => setIsOpen(false)}>
                            Projects
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={linkClass} onClick={() => setIsOpen(false)}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={linkClass} onClick={() => setIsOpen(false)}>
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/prayer" className={linkClass} onClick={() => setIsOpen(false)}>
                            Prayer
                        </NavLink>
                    </li>
                    <li>
                        <Link 
                            to="/favorites" 
                            className="nav-icon-link"
                            onClick={() => setIsOpen(false)}
                            title="Favorites"
                        >
                            <motion.div
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.98 }}
                                className="icon-wrapper"
                            >
                                <i className="fas fa-heart"></i>
                                {favCount > 0 && (
                                    <motion.span 
                                        className="badge"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                                    >
                                        {favCount}
                                    </motion.span>
                                )}
                            </motion.div>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/cart" 
                            className="nav-icon-link"
                            onClick={() => setIsOpen(false)}
                            title="Shopping Cart"
                        >
                            <motion.div
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.98 }}
                                className="icon-wrapper"
                            >
                                <i className="fas fa-shopping-cart"></i>
                                {cartCount > 0 && (
                                    <motion.span 
                                        className="badge"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </motion.div>
                        </Link>
                    </li>
                    <li>
                        <NavLink
                            to="/signup"
                            className={({ isActive }) =>
                                isActive ? "nav-link active btn-signup" : "nav-link btn-signup"
                            }
                            onClick={() => setIsOpen(false)}
                        >
                            Sign Up
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;