import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ onOpenEnquiryForm }) => {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isSpecialPage =
    location.pathname === "/about" ||
    location.pathname === "/contact" ||
    location.pathname === "/terms";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColor = "#000000";

  const headerBackground =
    isSpecialPage || scrolled ? "rgba(255,255,255,0.98)" : "transparent";

  const styles = {
    header: {
      backgroundColor: headerBackground,
      color: textColor,
      padding: scrolled ? "6px 32px" : "10px 32px",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: "all 0.25s ease",
      boxShadow:
        isSpecialPage || scrolled
          ? "0 2px 12px rgba(0, 0, 0, 0.08)"
          : "none",
      borderBottom:
        isSpecialPage || scrolled ? "1px solid #e5e7eb" : "none",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: scrolled ? "1.4rem" : "1.6rem",
      fontWeight: "700",
      margin: 0,
      color: textColor,
      fontFamily: "'Georgia', serif",
      transition: "0.25s",
    },
    subtitle: {
      fontSize: scrolled ? "0.7rem" : "0.8rem",
      marginTop: "2px",
      color: "#444",
      fontStyle: "italic",
      transition: "0.25s",
    },
    nav: {
      display: "flex",
      gap: "22px",
      alignItems: "center",
    },
    mobileNav: {
      display: "flex",
      flexDirection: "column",
      gap: "15px",
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      backgroundColor: "rgba(255,255,255,0.98)",
      padding: "20px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      borderTop: "1px solid #e5e7eb",
    },
    navLink: {
      color: textColor,
      textDecoration: "none",
      fontWeight: "500",
      fontSize: scrolled ? "0.85rem" : "0.95rem",
      transition: "0.2s",
      position: "relative",
      padding: "4px 0",
      cursor: "pointer",
    },
    enquiryButton: {
      backgroundColor: "#00ba76",
      color: "white",
      border: "none",
      padding: "8px 16px",
      borderRadius: "5px",
      fontWeight: "500",
      fontSize: scrolled ? "0.85rem" : "0.95rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    navLinkHover: { color: "#2c5530" },
    underline: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "2px",
      backgroundColor: "#2c5530",
      transform: "scaleX(0)",
      transition: "0.3s ease",
    },
    mobileMenuButton: {
      display: "none",
      background: "none",
      border: "none",
      fontSize: "1.5rem",
      cursor: "pointer",
      color: textColor,
    },
  };

  const navItems = [
    { text: "Home", path: "/" },
    { text: "About Us", path: "/about" },
    { text: "Contact Us", path: "/contact" },
  ];

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div>
          <h1 style={styles.title}>
Dietitian Karpagam</h1>
          <p style={styles.subtitle}>Redefining wellness through food science</p>
        </div>

        {/* Desktop Navigation */}
        <nav style={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.text}
              to={item.path}
              style={{
                ...styles.navLink,
                ...(hoveredLink === item.text ? styles.navLinkHover : {}),
              }}
              onMouseEnter={() => setHoveredLink(item.text)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {item.text}
              <span
                style={{
                  ...styles.underline,
                  transform:
                    hoveredLink === item.text ? "scaleX(1)" : "scaleX(0)",
                }}
              />
            </Link>
          ))}
          <button 
            style={styles.enquiryButton}
            onClick={onOpenEnquiryForm}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#009a63';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#00ba76';
            }}
          >
            Enquiry Form
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          style={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div style={styles.mobileNav}>
            {navItems.map((item) => (
              <Link
                key={item.text}
                to={item.path}
                style={styles.navLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.text}
              </Link>
            ))}
            <button 
              style={styles.enquiryButton}
              onClick={() => {
                onOpenEnquiryForm();
                setIsMobileMenuOpen(false);
              }}
            >
              Enquiry Form
            </button>
          </div>
        )}
      </div>

      {/* Responsive CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-nav { 
              display: none !important; 
            }
            .mobile-menu-button { 
              display: block !important; 
            }
          }
          @media (min-width: 769px) {
            .mobile-nav { 
              display: none !important; 
            }
            .mobile-menu-button { 
              display: none !important; 
            }
          }
        `}
      </style>
    </header>
  );
};



export default Header;
