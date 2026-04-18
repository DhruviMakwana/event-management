"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className={`navbar-container ${isScrolled ? "navbar-scrolled" : "navbar-transparent"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo - Left */}
        <div className="flex-1 flex justify-start">
          <div className="cursor-pointer">
            <span className="logo-text">Society</span>
          </div>
        </div>

        {/* Center Links - Middle */}
        <div className="hidden lg:flex items-center gap-12 flex-1 justify-center">
          {["Home", "About", "Events", "Blogs", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
        </div>

        {/* Auth Actions - Right */}
        <div className="flex items-center gap-6 flex-1 justify-end">
          <button
            onClick={toggleDarkMode}
            className="theme-toggle-btn"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden sm:flex items-center gap-8">
            <button className="auth-btn-login">Login</button>
            <button className="auth-btn-signup">
              Sign Up
              <span style={{ fontSize: '0.7rem' }}>↗</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
