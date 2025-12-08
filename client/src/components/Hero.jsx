import React from 'react';
import NaturalBackgroundImage from '../img/image10.png';

const HeroSection = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section style={styles.section} className="hero-section">
      <div style={styles.overlay} className="hero-overlay"></div>
      <div style={styles.container} className="hero-container">
        <div style={styles.content} className="hero-content">
          <h1 style={styles.heading} className="hero-heading">
            Personalized Diet Plans<br />
            for Weight Loss, PCOS,<br />
            Diabetes & More
          </h1>

          <p style={styles.subheading} className="hero-subheading">
            Transform your health with expert dietary guidance tailored to your
            unique needs and lifestyle.
          </p>

          <button
            style={styles.button}
            className="hero-button"
            onClick={scrollToContact}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#00a869';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#00ba76';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Start Your Journey
          </button>
        </div>
      </div>

      {/* Responsive CSS */}
      <style>
        {`
          /* Default - Desktop */
          .hero-section {
            background-position: center !important;
            background-size: cover !important;
          }
          
          /* iPhone SE (375px) */
          @media (max-width: 375px) {
            .hero-section {
              min-height: 420px !important;
              background-position: 70% center !important;
            }
            .hero-heading {
              font-size: 1.5rem !important;
              line-height: 1.3 !important;
            }
            .hero-subheading {
              font-size: 0.85rem !important;
              padding: 0 5px !important;
            }
            .hero-button {
              font-size: 0.9rem !important;
              padding: 10px 18px !important;
            }
          }
          
          /* iPhone XR, iPhone 12 Pro (390-430px) */
          @media (min-width: 376px) and (max-width: 430px) {
            .hero-section {
              min-height: 450px !important;
              background-position: 68% center !important;
            }
            .hero-heading {
              font-size: 1.6rem !important;
            }
          }
          
          /* iPhone 14 Pro Max (430px) */
          @media (min-width: 431px) and (max-width: 480px) {
            .hero-section {
              min-height: 470px !important;
              background-position: 65% center !important;
            }
            .hero-heading {
              font-size: 1.7rem !important;
            }
          }
          
          /* Pixel 7, Samsung Galaxy S8+ (412-420px) */
          @media (min-width: 410px) and (max-width: 420px) {
            .hero-section {
              background-position: 67% center !important;
            }
          }
          
          /* Samsung Galaxy S20 Ultra, A51/71 (384-412px) */
          @media (min-width: 380px) and (max-width: 415px) {
            .hero-section {
              background-position: 69% center !important;
            }
          }
          
          /* Tablet (iPad Mini, iPad Air) */
          @media (min-width: 768px) and (max-width: 1024px) {
            .hero-section {
              min-height: 550px !important;
              background-position: 60% center !important;
            }
            .hero-heading {
              font-size: 2rem !important;
              text-align: left !important;
            }
            .hero-subheading {
              font-size: 0.95rem !important;
              text-align: left !important;
            }
            .hero-content {
              max-width: 450px !important;
            }
            .hero-container {
              padding: 0 40px !important;
            }
          }
          
          /* iPad Pro, Surface Pro 7 (1024px - 1366px) */
          @media (min-width: 1025px) and (max-width: 1366px) {
            .hero-section {
              min-height: 700px !important;
              background-position: 55% center !important;
            }
            .hero-heading {
              font-size: 2.4rem !important;
            }
          }
          
          /* Foldable devices (Galaxy Z Fold 5, Asus Zenbook Fold) */
          @media (min-width: 768px) and (max-height: 700px) {
            .hero-section {
              min-height: 500px !important;
              background-position: 58% center !important;
            }
          }
          
          /* Surface Duo (540px - 720px) */
          @media (min-width: 540px) and (max-width: 720px) {
            .hero-section {
              min-height: 500px !important;
              background-position: 62% center !important;
            }
            .hero-heading {
              font-size: 1.9rem !important;
            }
          }
          
          /* Nest Hub (1024px) */
          @media (min-width: 1024px) and (max-height: 600px) {
            .hero-section {
              min-height: 500px !important;
              background-position: 57% center !important;
            }
          }
          
          /* Nest Hub Max (1280px) */
          @media (min-width: 1280px) and (max-height: 800px) {
            .hero-section {
              min-height: 600px !important;
            }
          }
          
          /* Mobile devices landscape */
          @media (max-width: 896px) and (orientation: landscape) {
            .hero-section {
              min-height: 300px !important;
              background-position: 50% center !important;
            }
            .hero-heading {
              font-size: 1.5rem !important;
              margin-bottom: 10px !important;
            }
            .hero-subheading {
              font-size: 0.8rem !important;
              margin-bottom: 15px !important;
            }
            .hero-content {
              padding-top: 10px !important;
            }
          }
          
          /* Large desktop screens */
          @media (min-width: 1440px) {
            .hero-section {
              min-height: 850px !important;
              background-position: 45% center !important;
            }
            .hero-heading {
              font-size: 3rem !important;
            }
            .hero-subheading {
              font-size: 1.1rem !important;
            }
          }
          
          /* Extra large screens */
          @media (min-width: 1920px) {
            .hero-section {
              min-height: 900px !important;
              background-position: 40% center !important;
            }
          }
          
          /* Common mobile adjustments */
          @media (max-width: 767px) {
            .hero-section {
              background-position: 65% center !important;
            }
            .hero-heading {
              text-align: center !important;
            }
            .hero-subheading {
              text-align: center !important;
              margin-bottom: 24px !important;
            }
            .hero-content {
              max-width: 100% !important;
              align-items: center !important;
              justify-content: center !important;
              margin: 0 auto !important;
            }
            .hero-container {
              padding: 0 20px !important;
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;
            }
            .hero-button {
              align-self: center !important;
            }
          }
          
          /* Small mobile text adjustments */
          @media (max-width: 480px) {
            .hero-heading {
              font-size: 1.6rem !important;
              margin-bottom: 12px !important;
            }
            .hero-subheading {
              font-size: 0.9rem !important;
              margin-bottom: 20px !important;
              padding: 0 10px !important;
            }
            .hero-button {
              font-size: 0.95rem !important;
              padding: 10px 20px !important;
            }
          }
          
          /* For better image display */
          .hero-section {
            background-attachment: scroll !important;
          }
          
          /* Ensure content is properly centered */
          .hero-container {
            height: 100% !important;
            display: flex !important;
            align-items: center !important;
          }
          
          /* Adjust overlay opacity for better visibility */
          @media (max-width: 768px) {
            .hero-overlay {
              background-color: rgba(255, 255, 255, 0.9) !important;
            }
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    minHeight: '750px',
    display: 'flex',
    alignItems: 'center',
    backgroundImage: `url(${NaturalBackgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'scroll',
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    zIndex: 1,
  },

  container: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 40px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
  },

  content: {
    maxWidth: '550px',
    display: 'flex',
    flexDirection: 'column',
  },

  heading: {
    fontSize: '2.6rem',
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: '1.25',
    marginBottom: '16px',
    letterSpacing: '-0.01em',
  },

  subheading: {
    fontSize: '1rem',
    color: '#4a5568',
    lineHeight: '1.55',
    marginBottom: '28px',
  },

  button: {
    backgroundColor: '#00ba76',
    color: '#ffffff',
    fontSize: '1.05rem',
    fontWeight: '600',
    padding: '14px 28px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px rgba(0, 186, 118, 0.3)',
    alignSelf: 'flex-start',
  },
};

export default HeroSection;