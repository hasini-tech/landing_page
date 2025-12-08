import React, { useState, useEffect } from 'react';
import { 
  FaGraduationCap, 
  FaCheck, 
  FaHeart, 
  FaUserMd, 
  FaFemale, 
  FaLeaf, 
  FaBullseye,
  FaBalanceScale,
  FaStethoscope,
  FaAppleAlt,
  FaArrowRight
} from 'react-icons/fa';

// 1. IMPORT YOUR IMAGE
// Make sure this path is correct for your project structure.
import profileImage from '../img/image8.png';

// --- TEXT CONTENT ---
const shortBio = `
  I'm Dietitian Karpagam, a practical and service oriented nutrition professional with over 6 years of experience in clinical and lifestyle nutrition. After completing my M.Sc. in Clinical Nutrition and working at Apollo Hospitals, Chennai, I've helped hundreds of individuals transform their health through science-based, realistic diet plans.
`;

const longBio = `
  I'm Karpagam, Clinical dietitian a practical, empathetic, and service oriented nutrition professional with over 6 years of experience helping people achieve sustainable health transformations through the most powerful medicine food.

  After completing my M.Sc. in Clinical Nutrition from Sri Ramachandra Institute of Higher Education and Research, I began my career at Apollo Hospitals, Greams Road, Chennai, where I gained rich hands on experience managing diverse clinical and lifestyle cases.

  Over the years, I've helped individuals reclaim their health from a 55-year-old prediabetic woman who has maintained normal A1c levels for over three years, to busy working professionals who achieved healthy weight loss without fad or restrictive diets.

  At Karps Wellness, I bring science-backed nutrition, practical meal planning, and lifestyle guidance together to create customised diet programs that are easy to follow, enjoyable, and result-oriented.

  My approach is simple:
  No extremes. No deprivation.
  Just conscious eating, consistent habits, and smart nutrition choices.

  Beyond consultations, I've also been part of several nutrition awareness programs, motivational talks, and health events, where I share one core message: wellness doesn't begin in the lab or the gym it begins on your plate.

  Whether it's for weight loss, diabetes management, PCOS, chronic disease management or simply eating better I'm here to help you make nutrition a part of your lifestyle, not a temporary fix.

  Because true wellness starts from within and I'm here to guide you, one meal, one habit, and one conscious step at a time.
`;

// --- INLINE STYLES ---
const styles = {
  pageContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #e8f5e9 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  
  // Navigation Styles
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    zIndex: 50,
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoCircle: {
    width: '40px',
    height: '40px',
    backgroundColor: '#0d9488',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: '20px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
  },
  navLinks: {
    display: 'flex',
    gap: '32px',
    color: '#4b5563',
  },
  navLink: {
    textDecoration: 'none',
    color: '#4b5563',
    transition: 'color 0.3s',
    cursor: 'pointer',
    fontSize: '14px',
  },
  navLinkActive: {
    fontWeight: '600',
    color: '#0d9488',
  },
  navButton: {
    backgroundColor: '#0d9488',
    color: '#ffffff',
    padding: '8px 16px',
    borderRadius: '9999px',
    border: 'none',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    fontSize: '14px',
    whiteSpace: 'nowrap',
  },
  
  // Hero Section Styles
  heroSection: {
    paddingTop: '100px',
    paddingBottom: '60px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  heroContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '48px',
    alignItems: 'center',
  },
  
  // Image Column Styles
  imageColumnWrapper: {
    position: 'relative',
    marginBottom: '40px',
  },
  decorativeCircle1: {
    position: 'absolute',
    top: '-16px',
    left: '-16px',
    width: '80px',
    height: '80px',
    backgroundColor: '#b2dfdb',
    borderRadius: '50%',
    opacity: 0.3,
    filter: 'blur(20px)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: '-16px',
    right: '-16px',
    width: '100px',
    height: '100px',
    backgroundColor: '#c8e6c9',
    borderRadius: '50%',
    opacity: 0.3,
    filter: 'blur(20px)',
  },
  mainImageContainer: {
    position: 'relative',
    zIndex: 10,
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
    width: '100%',
    height: '450px', // Fixed height for desktop
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover', // Ensures image covers container properly
    display: 'block',
  },
  floatingBadge1: {
    position: 'absolute',
    bottom: '16px',
    left: '-12px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
    padding: '12px',
    zIndex: 20,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    maxWidth: '200px',
  },
  badgeIcon: {
    width: '36px',
    height: '36px',
    backgroundColor: '#e0f2f1',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#0d9488',
  },
  badgeText: {
    display: 'flex',
    flexDirection: 'column',
  },
  badgeTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: '12px',
  },
  badgeSubtitle: {
    fontSize: '10px',
    color: '#6b7280',
  },
  floatingBadge2: {
    position: 'absolute',
    top: '16px',
    right: '-12px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
    padding: '12px',
    zIndex: 20,
    textAlign: 'center',
  },
  badgeNumber: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#0d9488',
  },
  badgeLabel: {
    fontSize: '10px',
    color: '#6b7280',
    fontWeight: '500',
  },
  
  // Text Column Styles
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  tagline: {
    display: 'inline-block',
    color: '#0d9488',
    fontWeight: '600',
    fontSize: '12px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  mainTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1f2937',
    lineHeight: '1.2',
    marginBottom: '8px',
  },
  titleAccent: {
    display: 'block',
    color: '#0d9488',
    marginTop: '4px',
    fontSize: '28px',
  },
  titleUnderline: {
    width: '60px',
    height: '3px',
    background: 'linear-gradient(to right, #0d9488, #059669)',
    borderRadius: '9999px',
  },
  bioText: {
    fontSize: '16px',
    color: '#4b5563',
    lineHeight: '1.6',
  },
  
  // Key Points Grid
  keyPointsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    padding: '20px 0',
  },
  keyPoint: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
  },
  keyPointIcon: {
    width: '28px',
    height: '28px',
    backgroundColor: '#e0f2f1',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#0d9488',
    flexShrink: 0,
    fontSize: '12px',
  },
  keyPointText: {
    display: 'flex',
    flexDirection: 'column',
  },
  keyPointTitle: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: '14px',
  },
  keyPointDesc: {
    fontSize: '12px',
    color: '#6b7280',
  },
  
  // Quote Styles
  quoteBox: {
    background: 'linear-gradient(to right, #e0f2f1, #e8f5e9)',
    borderLeft: '4px solid #0d9488',
    padding: '20px',
    borderRadius: '0 12px 12px 0',
  },
  quoteText: {
    color: '#374151',
    fontStyle: 'italic',
    fontSize: '16px',
    lineHeight: '1.5',
  },
  
  // CTA Button
  ctaButton: {
    background: 'linear-gradient(to right, #0d9488, #059669)',
    color: '#ffffff',
    padding: '14px 24px',
    borderRadius: '9999px',
    border: 'none',
    fontWeight: '600',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 8px 20px rgba(13, 148, 136, 0.3)',
    transition: 'all 0.3s ease',
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto',
  },
  ctaButtonHover: {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 25px rgba(13, 148, 136, 0.4)',
  },
  
  // Full Bio Section Styles
  fullBioSection: {
    padding: '60px 16px',
    backgroundColor: '#f9fafb',
  },
  fullBioContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  fullBioGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '32px',
    alignItems: 'flex-start',
  },
  fullBioContent: {
    backgroundColor: '#ffffff',
    padding: '24px',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
  },
  fullBioTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '20px',
  },
  fullBioParagraph: {
    fontSize: '16px',
    color: '#4b5563',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  fullBioSidebar: {
    position: 'sticky',
    top: '80px',
  },
  sidebarImage: {
    width: '100%',
    height: '300px',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    marginBottom: '20px',
    objectFit: 'cover',
  },
  credentialsBox: {
    background: 'linear-gradient(135deg, #e0f2f1 0%, #e8f5e9 100%)',
    padding: '20px',
    borderRadius: '16px',
  },
  credentialsTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '12px',
    fontSize: '18px',
  },
  credentialsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  credentialItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    fontSize: '14px',
    color: '#374151',
  },
  credentialBullet: {
    color: '#0d9488',
    flexShrink: 0,
  },
  
  // Specializations Section
  specializationsSection: {
    padding: '60px 16px',
    backgroundColor: '#ffffff',
  },
  specializationsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '12px',
  },
  specializationsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(1, 1fr)',
    gap: '24px',
  },
  specializationCard: {
    background: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)',
    padding: '20px',
    borderRadius: '16px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
  },
  specializationCardHover: {
    transform: 'translateY(-5px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.12)',
  },
  cardIcon: {
    fontSize: '24px',
    marginBottom: '12px',
    color: '#0d9488',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '8px',
  },
  cardDesc: {
    color: '#6b7280',
    fontSize: '14px',
    lineHeight: '1.5',
  },
};

// Mobile-specific styles
const mobileStyles = {
  navContainer: {
    padding: '12px 16px',
  },
  logoText: {
    fontSize: '18px',
  },
  heroSection: {
    paddingTop: '80px',
    paddingBottom: '40px',
  },
  heroGrid: {
    gridTemplateColumns: '1fr',
    gap: '32px',
  },
  mainTitle: {
    fontSize: '28px',
  },
  titleAccent: {
    fontSize: '24px',
  },
  // FIX FOR MOBILE IMAGE
  mainImageContainer: {
    height: '350px', // Proper height for mobile
  },
  floatingBadge1: {
    bottom: '10px',
    left: '10px',
    padding: '10px',
    maxWidth: '180px',
    right: 'auto',
  },
  floatingBadge2: {
    top: '10px',
    right: '10px',
    padding: '10px',
    left: 'auto',
  },
  badgeIcon: {
    width: '32px',
    height: '32px',
  },
  badgeTitle: {
    fontSize: '11px',
  },
  badgeNumber: {
    fontSize: '20px',
  },
  keyPointsGrid: {
    gridTemplateColumns: '1fr',
    gap: '12px',
  },
  fullBioTitle: {
    fontSize: '24px',
  },
  specializationsGrid: {
    gap: '16px',
  },
  sectionTitle: {
    fontSize: '24px',
  },
  // Fix sidebar image for mobile
  sidebarImage: {
    height: '250px',
  },
};

// Tablet-specific styles
const tabletStyles = {
  heroGrid: {
    gridTemplateColumns: '1fr 1fr',
    gap: '32px',
  },
  mainImageContainer: {
    height: '400px',
  },
  specializationsGrid: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  keyPointsGrid: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  fullBioGrid: {
    gridTemplateColumns: '1fr',
  },
};

// Desktop-specific styles
const desktopStyles = {
  heroGrid: {
    gridTemplateColumns: '1fr 1fr',
  },
  specializationsGrid: {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
  fullBioGrid: {
    gridTemplateColumns: '2fr 1fr',
  },
  ctaButton: {
    width: 'auto',
    maxWidth: 'none',
    margin: '0',
  },
};

// Specialization data with proper icons
const specializations = [
  { icon: FaBalanceScale, title: 'Weight Management', desc: 'Healthy weight loss and weight gain plans without fad diets.' },
  { icon: FaStethoscope, title: 'Diabetes Care', desc: 'Nutrition support for Type 1 & 2 diabetes, Prediabetes & GDM.' },
  { icon: FaFemale, title: 'Women\'s Hormonal & Maternal Health', desc: 'Diet plans for PCOS/PCOD, fertility, pregnancy & postpartum wellness.' },
  { icon: FaHeart, title: 'Heart Health', desc: 'Heart-friendly nutrition for cholesterol, BP & overall cardiac wellness.' },
  { icon: FaLeaf, title: 'Lifestyle Nutrition', desc: 'Everyday healthy habits for better energy, gut health & immunity.' },
  { icon: FaBullseye, title: 'Chronic Disease Nutrition', desc: 'Therapeutic diets for thyroid, fatty liver, hypertension, kidney issues & more.' }
];

// --- MAIN COMPONENT ---
const AboutUs = ({ onOpenEnquiryForm }) => {
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [showFullBio, setShowFullBio] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth > 768 && windowWidth <= 1024;
  
  // Combine base styles with responsive styles
  const getResponsiveStyles = () => {
    let responsiveStyles = { ...styles };
    
    if (isMobile) {
      // Apply mobile styles
      Object.keys(mobileStyles).forEach(key => {
        responsiveStyles[key] = { ...responsiveStyles[key], ...mobileStyles[key] };
      });
    } else if (isTablet) {
      // Apply tablet styles
      Object.keys(tabletStyles).forEach(key => {
        responsiveStyles[key] = { ...responsiveStyles[key], ...tabletStyles[key] };
      });
    } else {
      // Apply desktop styles
      Object.keys(desktopStyles).forEach(key => {
        responsiveStyles[key] = { ...responsiveStyles[key], ...desktopStyles[key] };
      });
    }
    
    return responsiveStyles;
  };

  const responsiveStyles = getResponsiveStyles();

  const handleLearnMore = () => {
    setShowFullBio(true);
    setTimeout(() => {
      const fullBioSection = document.querySelector('#full-bio');
      if (fullBioSection) {
        fullBioSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const renderParagraphs = (text) => {
    return text.split('\n\n').map((paragraph, index) => (
      <p key={index} style={responsiveStyles.fullBioParagraph}>{paragraph.trim()}</p>
    ));
  };

  return (
    <div style={responsiveStyles.pageContainer}>
      {/* Navigation */}
      <nav style={responsiveStyles.nav}>
        <div style={responsiveStyles.navContainer}>
          <div style={responsiveStyles.logoContainer}>
            <div style={responsiveStyles.logoCircle}>K</div>
            <span style={responsiveStyles.logoText}>Karps Wellness</span>
          </div>
          {!isMobile && (
            <div style={responsiveStyles.navLinks}>
              <a href="/" style={responsiveStyles.navLink}>Home</a>
              <a href="#services" style={responsiveStyles.navLink}>Services</a>
              <a href="#about" style={{...responsiveStyles.navLink, ...responsiveStyles.navLinkActive}}>About</a>
              <a href="/contact" style={responsiveStyles.navLink}>Contact</a>
            </div>
          )}
          <button 
            style={responsiveStyles.navButton}
            onClick={onOpenEnquiryForm}
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={responsiveStyles.heroSection}>
        <div style={responsiveStyles.heroContainer}>
          <div style={responsiveStyles.heroGrid}>
            
            {/* Image Column - Moved to top for mobile */}
            {isMobile && (
              <div style={responsiveStyles.imageColumnWrapper}>
                <div style={responsiveStyles.decorativeCircle1}></div>
                <div style={responsiveStyles.decorativeCircle2}></div>
                
                <div style={responsiveStyles.mainImageContainer}>
                  <img 
                    src={profileImage} 
                    alt="Dietitian Karpagam" 
                    style={responsiveStyles.mainImage}
                    onError={(e) => {
                      console.error('Image failed to load');
                      e.target.style.backgroundColor = '#e0f2f1';
                    }}
                  />
                </div>

                {/* Floating Badges */}
                <div style={responsiveStyles.floatingBadge1}>
                  <div style={responsiveStyles.badgeIcon}>
                    <FaGraduationCap />
                  </div>
                  <div style={responsiveStyles.badgeText}>
                    <div style={responsiveStyles.badgeTitle}>M.Sc Clinical Nutrition</div>
                    <div style={responsiveStyles.badgeSubtitle}>SRIHER</div>
                  </div>
                </div>

                <div style={responsiveStyles.floatingBadge2}>
                  <div style={responsiveStyles.badgeNumber}>6+</div>
                  <div style={responsiveStyles.badgeLabel}>Years Experience</div>
                </div>
              </div>
            )}

            {/* Text Column */}
            <div style={responsiveStyles.textColumn}>
              <span style={responsiveStyles.tagline}>Professional Nutrition Expert</span>
              
              <div>
                <h1 style={responsiveStyles.mainTitle}>
                  About
                  <span style={responsiveStyles.titleAccent}>Dietitian Karpagam</span>
                </h1>
                <div style={responsiveStyles.titleUnderline}></div>
              </div>

              <p style={responsiveStyles.bioText}>{shortBio.trim()}</p>

              {/* Key Points */}
              <div style={responsiveStyles.keyPointsGrid}>
                <div style={responsiveStyles.keyPoint}>
                  <div style={responsiveStyles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={responsiveStyles.keyPointText}>
                    <div style={responsiveStyles.keyPointTitle}>Science-Based</div>
                    <div style={responsiveStyles.keyPointDesc}>Evidence-backed nutrition</div>
                  </div>
                </div>
                <div style={responsiveStyles.keyPoint}>
                  <div style={responsiveStyles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={responsiveStyles.keyPointText}>
                    <div style={responsiveStyles.keyPointTitle}>Personalized Plans</div>
                    <div style={responsiveStyles.keyPointDesc}>Tailored to your needs</div>
                  </div>
                </div>
                <div style={responsiveStyles.keyPoint}>
                  <div style={responsiveStyles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={responsiveStyles.keyPointText}>
                    <div style={responsiveStyles.keyPointTitle}>Sustainable Results</div>
                    <div style={responsiveStyles.keyPointDesc}>Long-term wellness</div>
                  </div>
                </div>
                <div style={responsiveStyles.keyPoint}>
                  <div style={responsiveStyles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={responsiveStyles.keyPointText}>
                    <div style={responsiveStyles.keyPointTitle}>Clinical Expertise</div>
                    <div style={responsiveStyles.keyPointDesc}>Apollo Hospitals trained</div>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div style={responsiveStyles.quoteBox}>
                <p style={responsiveStyles.quoteText}>
                  "Wellness doesn't begin in the lab or gym — it begins on your plate."
                </p>
              </div>

              {/* CTA Button */}
              <button
                style={{
                  ...responsiveStyles.ctaButton,
                  ...(isButtonHovered ? responsiveStyles.ctaButtonHover : {})
                }}
                onClick={handleLearnMore}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
              >
                Learn More About My Journey
                <FaArrowRight style={{ marginLeft: '8px' }} />
              </button>
            </div>

            {/* Image Column - Desktop/Tablet (shown after text column for mobile) */}
            {!isMobile && (
              <div style={responsiveStyles.imageColumnWrapper}>
                <div style={responsiveStyles.decorativeCircle1}></div>
                <div style={responsiveStyles.decorativeCircle2}></div>
                
                <div style={responsiveStyles.mainImageContainer}>
                  <img 
                    src={profileImage} 
                    alt="Dietitian Karpagam" 
                    style={responsiveStyles.mainImage}
                    onError={(e) => {
                      console.error('Image failed to load');
                      e.target.style.backgroundColor = '#e0f2f1';
                    }}
                  />
                </div>

                {/* Floating Badges */}
                <div style={responsiveStyles.floatingBadge1}>
                  <div style={responsiveStyles.badgeIcon}>
                    <FaGraduationCap />
                  </div>
                  <div style={responsiveStyles.badgeText}>
                    <div style={responsiveStyles.badgeTitle}>M.Sc Clinical Nutrition</div>
                    <div style={responsiveStyles.badgeSubtitle}>SRIHER</div>
                  </div>
                </div>

                <div style={responsiveStyles.floatingBadge2}>
                  <div style={responsiveStyles.badgeNumber}>6+</div>
                  <div style={responsiveStyles.badgeLabel}>Years Experience</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full Bio Section - Shows when button is clicked */}
      {showFullBio && (
        <section id="full-bio" style={responsiveStyles.fullBioSection}>
          <div style={responsiveStyles.fullBioContainer}>
            <div style={responsiveStyles.fullBioGrid}>
              <div style={responsiveStyles.fullBioContent}>
                <h2 style={responsiveStyles.fullBioTitle}>My Complete Journey</h2>
                {renderParagraphs(longBio)}
              </div>
              
              {!isMobile && (
                <div style={responsiveStyles.fullBioSidebar}>
                  <img 
                    src={profileImage}
                    alt="Dietitian Karpagam"
                    style={responsiveStyles.sidebarImage}
                    onError={(e) => {
                      console.error('Image failed to load');
                      e.target.style.backgroundColor = '#e0f2f1';
                    }}
                  />
                  <div style={responsiveStyles.credentialsBox}>
                    <h3 style={responsiveStyles.credentialsTitle}>Credentials</h3>
                    <div style={responsiveStyles.credentialsList}>
                      <div style={responsiveStyles.credentialItem}>
                        <span style={responsiveStyles.credentialBullet}>•</span>
                        <span>M.Sc. Clinical Nutrition (SRIHER)</span>
                      </div>
                      <div style={responsiveStyles.credentialItem}>
                        <span style={responsiveStyles.credentialBullet}>•</span>
                        <span>Apollo Hospitals Experience</span>
                      </div>
                      <div style={responsiveStyles.credentialItem}>
                        <span style={responsiveStyles.credentialBullet}>•</span>
                        <span>6+ Years Clinical Practice</span>
                      </div>
                      <div style={responsiveStyles.credentialItem}>
                        <span style={responsiveStyles.credentialBullet}>•</span>
                        <span>Hundreds of Success Stories</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Specializations Section */}
      <section id="specializations" style={responsiveStyles.specializationsSection}>
        <div style={responsiveStyles.specializationsContainer}>
          <div style={responsiveStyles.sectionHeader}>
            <h2 style={responsiveStyles.sectionTitle}>Areas of Expertise</h2>
            <div style={{...responsiveStyles.titleUnderline, margin: '0 auto'}}></div>
          </div>
          
          <div style={responsiveStyles.specializationsGrid}>
            {specializations.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    ...responsiveStyles.specializationCard,
                    ...(hoveredCard === idx ? responsiveStyles.specializationCardHover : {})
                  }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div style={responsiveStyles.cardIcon}>
                    <IconComponent />
                  </div>
                  <h3 style={responsiveStyles.cardTitle}>{item.title}</h3>
                  <p style={responsiveStyles.cardDesc}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;