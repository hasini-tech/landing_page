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
    <section style={styles.section}>
      <div style={styles.overlay}></div>
      <div style={styles.container}>
        <div style={styles.content}>
          <h1 style={styles.heading}>
            Personalized Diet Plans<br />
            for Weight Loss, PCOS,<br />
            Diabetes & More
          </h1>

          <p style={styles.subheading}>
            Transform your health with expert dietary guidance tailored to your
            unique needs and lifestyle.
          </p>

          <button
            style={styles.button}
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
    backgroundPosition: 'center right',
    backgroundRepeat: 'no-repeat',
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
  },

  content: {
    maxWidth: '550px',
  },

  // 🔥 Updated Smaller Heading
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
  },
};

export default HeroSection;
