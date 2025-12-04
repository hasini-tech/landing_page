import React from 'react';
import { Link } from 'react-router-dom';
import doctorImage from '../img/image5.png'; // Adjust path as needed

const styles = {
  section: {
    padding: '80px 24px',
    backgroundColor: '#ffffff',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'flex-start', // Changed to flex-start for better alignment
    gap: '80px', // Increased gap
  },
  imageColumn: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
  },
  imageContainer: {
    width: '380px',
    height: '480px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  contentColumn: {
    flex: '1',
    paddingTop: '20px', // Added padding to align with image top
  },
  title: {
    fontSize: '2.8rem',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '25px',
    lineHeight: '1.1',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#4a5568',
    lineHeight: '1.7',
    marginBottom: '35px',
    maxWidth: '90%',
  },
  qualifications: {
    marginBottom: '45px',
  },
  qualificationItem: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '18px',
    fontSize: '1.1rem',
    color: '#2d3748',
    lineHeight: '1.6',
  },
  bullet: {
    color: '#4fd1c5',
    fontWeight: 'bold',
    marginRight: '15px',
    fontSize: '1.2rem',
    minWidth: '20px',
    marginTop: '2px',
  },
  qualificationText: {
    flex: '1',
  },
  buttonContainer: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    marginTop: '40px',
  },
  primaryButton: {
    backgroundColor: '#00ba76',
    color: '#ffffff',
    fontWeight: '600',
    padding: '16px 40px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center',
  },
  primaryButtonHover: {
    backgroundColor: '#38b2ac',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(79, 209, 197, 0.3)',
  },
  secondaryButton: {
    backgroundColor: '#2d3748',
    color: '#ffffff',
    fontWeight: '600',
    padding: '16px 40px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center',
  },
  secondaryButtonHover: {
    backgroundColor: '#1a202c',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(45, 55, 72, 0.3)',
  },
  // Horizontal line style
  divider: {
    height: '1px',
    backgroundColor: '#e2e8f0',
    margin: '40px 0',
    width: '100%',
  },
  // Responsive styles
  containerMobile: {
    flexDirection: 'column',
    gap: '50px',
    textAlign: 'left',
  },
  titleMobile: {
    fontSize: '2.2rem',
  },
  imageContainerMobile: {
    width: '100%',
    maxWidth: '350px',
    height: '450px',
  },
  buttonContainerMobile: {
    justifyContent: 'flex-start',
  },
  subtitleMobile: {
    maxWidth: '100%',
  },
};

const MeetTheDoctor = () => {
  const [isPrimaryHovered, setIsPrimaryHovered] = React.useState(false);
  const [isSecondaryHovered, setIsSecondaryHovered] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Combine styles for responsive design
  const dynamicContainerStyle = { 
    ...styles.container, 
    ...(isMobile ? styles.containerMobile : {}) 
  };
  
  const dynamicTitleStyle = { 
    ...styles.title, 
    ...(isMobile ? styles.titleMobile : {}) 
  };
  
  const dynamicImageContainerStyle = { 
    ...styles.imageContainer, 
    ...(isMobile ? styles.imageContainerMobile : {}) 
  };
  
  const dynamicButtonContainerStyle = { 
    ...styles.buttonContainer, 
    ...(isMobile ? styles.buttonContainerMobile : {}) 
  };

  const dynamicSubtitleStyle = {
    ...styles.subtitle,
    ...(isMobile ? styles.subtitleMobile : {})
  };

  const primaryButtonStyle = { 
    ...styles.primaryButton, 
    ...(isPrimaryHovered ? styles.primaryButtonHover : {}) 
  };

  const secondaryButtonStyle = { 
    ...styles.secondaryButton, 
    ...(isSecondaryHovered ? styles.secondaryButtonHover : {}) 
  };

  return (
    <section style={styles.section}>
      <div style={dynamicContainerStyle}>
        {/* Image Column - Left Side */}
        <div style={styles.imageColumn}>
          <div style={dynamicImageContainerStyle}>
            <img 
              src={doctorImage} 
              alt="Dr. Pradeepa Saravanan"
              style={styles.image}
            />
          </div>
        </div>

        {/* Content Column - Right Side */}
        <div style={styles.contentColumn}>
          <h2 style={dynamicTitleStyle}> Dietitian Karpagam</h2>
          
          <p style={dynamicSubtitleStyle}>
          I’m Dietitian Karpagam, a practical and service-oriented nutrition professional with over 6 years of experience in clinical and lifestyle nutrition. After completing my M.Sc. in Clinical Nutrition and working at Apollo Hospitals, Chennai, I’ve helped hundreds of individuals transform their health through science-based, realistic diet plans.
If you’re ready to eat better, feel better, and live better 
          </p>

          {/* Qualifications List */}
          <div style={styles.qualifications}>
            <div style={styles.qualificationItem}>
              <div style={styles.qualificationText}>
                <strong>"Wellness doesn’t begin in the lab or gym — it begins on your plate."</strong> 
              </div>
            </div>
            
            {/* <div style={styles.qualificationItem}>
              <span style={styles.bullet}>•</span>
              <div style={styles.qualificationText}>
                <strong>Certified Diabetes Educator</strong> - International Diabetes Federation
              </div>
            </div>
            
            <div style={styles.qualificationItem}>
              <span style={styles.bullet}>•</span>
              <div style={styles.qualificationText}>
                <strong>12+ Years Experience</strong> in Weight Management & Lifestyle Diseases
              </div>
            </div> */}
          </div>

          {/* Horizontal Divider */}
          <div style={styles.divider}></div>

          {/* Buttons */}
          <div style={dynamicButtonContainerStyle}>
            <Link 
              to="/about"
              style={primaryButtonStyle}
              onMouseEnter={() => setIsPrimaryHovered(true)}
              onMouseLeave={() => setIsPrimaryHovered(false)}
            >
              Know More About Me →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetTheDoctor;