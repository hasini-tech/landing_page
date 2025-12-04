import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa';

const styles = {
  footer: {
    backgroundColor: '#f8f9fa',
    color: '#333',
    padding: '40px 20px 20px 20px',
    fontFamily: 'Arial, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  mainContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '40px',
    paddingBottom: '30px',
    borderBottom: '1px solid #ddd',
  },
  branding: {
    flex: '1',
    minWidth: '300px',
  },
  clinicName: {
    color: '#00ba76',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
  },
  tagline: {
    color: '#666',
    fontSize: '1rem',
    margin: '0 0 20px 0',
    lineHeight: '1.5',
  },
  quickLinks: {
    flex: '1',
    minWidth: '200px',
  },
  connectWithUs: {
    flex: '1',
    minWidth: '200px',
  },
  sectionTitle: {
    color: '#00ba76',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
  },
  linksList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  linkItem: {
    marginBottom: '8px',
  },
  footerLink: {
    color: '#666',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease',
  },
  socialsContainer: {
    display: 'flex',
    gap: '12px',
    marginTop: '15px',
  },
  socialIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    color: 'white',
  },
  facebookIcon: {
    backgroundColor: '#1877f2',
  },
  instagramIcon: {
    background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
  },
  linkedinIcon: {
    backgroundColor: '#0077b5',
  },
  twitterIcon: {
    backgroundColor: '#1da1f2',
  },
  youtubeIcon: {
    backgroundColor: '#ff0000',
  },
  copyright: {
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#666',
    paddingTop: '20px',
    marginTop: '20px',
  },
  location: {
    color: '#666',
    fontSize: '0.9rem',
    marginTop: '10px',
  }
};

const Footer = () => {
  const quickLinks = [
    { text: 'About', path: '/about', isRouterLink: true },
    { text: 'Contact', path: '/contact', isRouterLink: true },
  ];

  return (
    <>
      <style>
        {`
          .footer-link:hover {
            color: #00ba76;
          }
          
          .social-icon {
            transition: all 0.3s ease;
          }
          
          .social-icon:hover {
            transform: translateY(-3px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          }
          
          .facebook-icon:hover {
            background-color: #166fe5 !important;
          }
          
          .instagram-icon:hover {
            opacity: 0.9;
          }
          
          .linkedin-icon:hover {
            background-color: #00639c !important;
          }
          
          .twitter-icon:hover {
            background-color: #1a91da !important;
          }
          
          .youtube-icon:hover {
            background-color: #e60000 !important;
          }
        `}
      </style>

      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.mainContent}>
            {/* Left Column: Branding and description */}
            <div style={styles.branding}>
              <h2 style={styles.clinicName}>Dietitian Karpagam</h2>
              <p style={styles.tagline}>
                Your trusted partner in achieving optimal health through personalized nutrition.
              </p>
              <div style={styles.location}>
                <span>📍 Thanjavur, Tamil Nadu</span>
              </div>
            </div>

            {/* Middle Column: Quick Links */}
            <div style={styles.quickLinks}>
              <h3 style={styles.sectionTitle}>Quick Links</h3>
              <ul style={styles.linksList}>
                {quickLinks.map(({ text, path, isRouterLink }) => (
                  <li key={text} style={styles.linkItem}>
                    {isRouterLink ? (
                      <Link to={path} style={styles.footerLink} className="footer-link">
                        {text}
                      </Link>
                    ) : (
                      <a href={path} style={styles.footerLink} className="footer-link">
                        {text}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Connect With Us */}
            <div style={styles.connectWithUs}>
              <h3 style={styles.sectionTitle}>Connect With Us</h3>
              <div style={styles.socialsContainer}>
                <a 
                  href="https://facebook.com" 
                  style={{...styles.socialIcon, ...styles.facebookIcon}} 
                  className="social-icon facebook-icon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a 
                  href="https://instagram.com" 
                  style={{...styles.socialIcon, ...styles.instagramIcon}} 
                  className="social-icon instagram-icon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a 
                  href="https://linkedin.com" 
                  style={{...styles.socialIcon, ...styles.linkedinIcon}} 
                  className="social-icon linkedin-icon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a 
                  href="https://twitter.com" 
                  style={{...styles.socialIcon, ...styles.twitterIcon}} 
                  className="social-icon twitter-icon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Twitter"
                >
                  <FaTwitter />
                </a>
                <a 
                  href="https://youtube.com" 
                  style={{...styles.socialIcon, ...styles.youtubeIcon}} 
                  className="social-icon youtube-icon" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div style={styles.copyright}>
            © 2025 Karps Wellness . All rights reserved
          </div>
        </div>
      </footer>
    </>
  );
};



export default Footer;