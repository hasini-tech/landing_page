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
  },
  navLinkActive: {
    fontWeight: '600',
    color: '#0d9488',
  },
  navButton: {
    backgroundColor: '#0d9488',
    color: '#ffffff',
    padding: '8px 24px',
    borderRadius: '9999px',
    border: 'none',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  
  // Hero Section Styles
  heroSection: {
    paddingTop: '128px',
    paddingBottom: '80px',
    paddingLeft: '24px',
    paddingRight: '24px',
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
  heroGridMobile: {
    gridTemplateColumns: '1fr',
    gap: '48px',
  },
  
  // Image Column Styles
  imageColumnWrapper: {
    position: 'relative',
  },
  decorativeCircle1: {
    position: 'absolute',
    top: '-24px',
    left: '-24px',
    width: '128px',
    height: '128px',
    backgroundColor: '#b2dfdb',
    borderRadius: '50%',
    opacity: 0.3,
    filter: 'blur(40px)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: '-24px',
    right: '-24px',
    width: '160px',
    height: '160px',
    backgroundColor: '#c8e6c9',
    borderRadius: '50%',
    opacity: 0.3,
    filter: 'blur(40px)',
  },
  mainImageContainer: {
    position: 'relative',
    zIndex: 10,
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
  },
  mainImage: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  floatingBadge1: {
    position: 'absolute',
    bottom: '32px',
    left: '-24px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    padding: '16px',
    zIndex: 20,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  badgeIcon: {
    width: '48px',
    height: '48px',
    backgroundColor: '#e0f2f1',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    color: '#0d9488',
  },
  badgeText: {
    display: 'flex',
    flexDirection: 'column',
  },
  badgeTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: '14px',
  },
  badgeSubtitle: {
    fontSize: '12px',
    color: '#6b7280',
  },
  floatingBadge2: {
    position: 'absolute',
    top: '32px',
    right: '-24px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    padding: '16px',
    zIndex: 20,
    textAlign: 'center',
  },
  badgeNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#0d9488',
  },
  badgeLabel: {
    fontSize: '12px',
    color: '#6b7280',
    fontWeight: '500',
  },
  
  // Text Column Styles
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  tagline: {
    display: 'inline-block',
    color: '#0d9488',
    fontWeight: '600',
    fontSize: '14px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  mainTitle: {
    fontSize: '56px',
    fontWeight: 'bold',
    color: '#1f2937',
    lineHeight: '1.2',
    marginBottom: '8px',
  },
  mainTitleMobile: {
    fontSize: '40px',
  },
  titleAccent: {
    display: 'block',
    color: '#0d9488',
    marginTop: '8px',
  },
  titleUnderline: {
    width: '80px',
    height: '4px',
    background: 'linear-gradient(to right, #0d9488, #059669)',
    borderRadius: '9999px',
  },
  bioText: {
    fontSize: '18px',
    color: '#4b5563',
    lineHeight: '1.75',
  },
  
  // Key Points Grid
  keyPointsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    padding: '24px 0',
  },
  keyPointsGridMobile: {
    gridTemplateColumns: '1fr',
  },
  keyPoint: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  keyPointIcon: {
    width: '32px',
    height: '32px',
    backgroundColor: '#e0f2f1',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#0d9488',
    flexShrink: 0,
    fontSize: '14px',
  },
  keyPointText: {
    display: 'flex',
    flexDirection: 'column',
  },
  keyPointTitle: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: '16px',
  },
  keyPointDesc: {
    fontSize: '14px',
    color: '#6b7280',
  },
  
  // Quote Styles
  quoteBox: {
    background: 'linear-gradient(to right, #e0f2f1, #e8f5e9)',
    borderLeft: '4px solid #0d9488',
    padding: '24px',
    borderRadius: '0 16px 16px 0',
  },
  quoteText: {
    color: '#374151',
    fontStyle: 'italic',
    fontSize: '18px',
    lineHeight: '1.6',
  },
  
  // CTA Button
  ctaButton: {
    background: 'linear-gradient(to right, #0d9488, #059669)',
    color: '#ffffff',
    padding: '16px 32px',
    borderRadius: '9999px',
    border: 'none',
    fontWeight: '600',
    fontSize: '18px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 10px 25px rgba(13, 148, 136, 0.3)',
    transition: 'all 0.3s ease',
  },
  ctaButtonHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 15px 35px rgba(13, 148, 136, 0.4)',
  },
  
  // Full Bio Section Styles
  fullBioSection: {
    padding: '80px 24px',
    backgroundColor: '#f9fafb',
  },
  fullBioContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  fullBioGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '48px',
    alignItems: 'flex-start',
  },
  fullBioGridMobile: {
    gridTemplateColumns: '1fr',
  },
  fullBioContent: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '24px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
  },
  fullBioTitle: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '24px',
  },
  fullBioParagraph: {
    fontSize: '18px',
    color: '#4b5563',
    lineHeight: '1.8',
    marginBottom: '24px',
  },
  fullBioSidebar: {
    position: 'sticky',
    top: '100px',
  },
  sidebarImage: {
    width: '100%',
    borderRadius: '24px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    marginBottom: '24px',
  },
  credentialsBox: {
    background: 'linear-gradient(135deg, #e0f2f1 0%, #e8f5e9 100%)',
    padding: '24px',
    borderRadius: '16px',
  },
  credentialsTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '16px',
    fontSize: '18px',
  },
  credentialsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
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
    padding: '80px 24px',
    backgroundColor: '#ffffff',
  },
  specializationsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '64px',
  },
  sectionTitle: {
    fontSize: '40px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '16px',
  },
  specializationsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '32px',
  },
  specializationsGridMobile: {
    gridTemplateColumns: '1fr',
  },
  specializationCard: {
    background: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
  },
  specializationCardHover: {
    transform: 'translateY(-8px)',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.12)',
  },
  cardIcon: {
    fontSize: '28px',
    marginBottom: '16px',
    color: '#0d9488',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '8px',
  },
  cardDesc: {
    color: '#6b7280',
    fontSize: '15px',
    lineHeight: '1.6',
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
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showFullBio, setShowFullBio] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      <p key={index} style={styles.fullBioParagraph}>{paragraph.trim()}</p>
    ));
  };

  return (
    <div style={styles.pageContainer}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.logoContainer}>
            <div style={styles.logoCircle}>K</div>
            <span style={styles.logoText}>Karps Wellness</span>
          </div>
          {!isMobile && (
            <div style={styles.navLinks}>
              <a href="/" style={styles.navLink}>Home</a>
              <a href="#services" style={styles.navLink}>Services</a>
              <a href="#about" style={{...styles.navLink, ...styles.navLinkActive}}>About</a>
              <a href="/contact" style={styles.navLink}>Contact</a>
            </div>
          )}
          <button 
            style={styles.navButton}
            onClick={onOpenEnquiryForm}
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroContainer}>
          <div style={{...styles.heroGrid, ...(isMobile ? styles.heroGridMobile : {})}}>
            
            {/* Image Column */}
            <div style={{...styles.imageColumnWrapper, order: isMobile ? 1 : 2}}>
              <div style={styles.decorativeCircle1}></div>
              <div style={styles.decorativeCircle2}></div>
              
              <div style={styles.mainImageContainer}>
                <img 
                  src={profileImage} 
                  alt="Dietitian Karpagam" 
                  style={styles.mainImage}
                />
              </div>

              {/* Floating Badges */}
              <div style={styles.floatingBadge1}>
                <div style={styles.badgeIcon}>
                  <FaGraduationCap />
                </div>
                <div style={styles.badgeText}>
                  <div style={styles.badgeTitle}>M.Sc Clinical Nutrition</div>
                  <div style={styles.badgeSubtitle}>SRIHER</div>
                </div>
              </div>

              <div style={styles.floatingBadge2}>
                <div style={styles.badgeNumber}>6+</div>
                <div style={styles.badgeLabel}>Years Experience</div>
              </div>
            </div>

            {/* Text Column */}
            <div style={{...styles.textColumn, order: isMobile ? 2 : 1}}>
              <span style={styles.tagline}>Professional Nutrition Expert</span>
              
              <div>
                <h1 style={{...styles.mainTitle, ...(isMobile ? styles.mainTitleMobile : {})}}>
                  About
                  <span style={styles.titleAccent}>Dietitian Karpagam</span>
                </h1>
                <div style={styles.titleUnderline}></div>
              </div>

              <p style={styles.bioText}>{shortBio.trim()}</p>

              {/* Key Points */}
              <div style={{...styles.keyPointsGrid, ...(isMobile ? styles.keyPointsGridMobile : {})}}>
                <div style={styles.keyPoint}>
                  <div style={styles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={styles.keyPointText}>
                    <div style={styles.keyPointTitle}>Science-Based</div>
                    <div style={styles.keyPointDesc}>Evidence-backed nutrition</div>
                  </div>
                </div>
                <div style={styles.keyPoint}>
                  <div style={styles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={styles.keyPointText}>
                    <div style={styles.keyPointTitle}>Personalized Plans</div>
                    <div style={styles.keyPointDesc}>Tailored to your needs</div>
                  </div>
                </div>
                <div style={styles.keyPoint}>
                  <div style={styles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={styles.keyPointText}>
                    <div style={styles.keyPointTitle}>Sustainable Results</div>
                    <div style={styles.keyPointDesc}>Long-term wellness</div>
                  </div>
                </div>
                <div style={styles.keyPoint}>
                  <div style={styles.keyPointIcon}>
                    <FaCheck />
                  </div>
                  <div style={styles.keyPointText}>
                    <div style={styles.keyPointTitle}>Clinical Expertise</div>
                    <div style={styles.keyPointDesc}>Apollo Hospitals trained</div>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div style={styles.quoteBox}>
                <p style={styles.quoteText}>
                  "Wellness doesn't begin in the lab or gym — it begins on your plate."
                </p>
              </div>

              {/* CTA Button */}
              <button
                style={{
                  ...styles.ctaButton,
                  ...(isButtonHovered ? styles.ctaButtonHover : {})
                }}
                onClick={handleLearnMore}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
              >
                Learn More About My Journey
                <FaArrowRight style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Bio Section - Shows when button is clicked */}
      {showFullBio && (
        <section id="full-bio" style={styles.fullBioSection}>
          <div style={styles.fullBioContainer}>
            <div style={{...styles.fullBioGrid, ...(isMobile ? styles.fullBioGridMobile : {})}}>
              <div style={styles.fullBioContent}>
                <h2 style={styles.fullBioTitle}>My Complete Journey</h2>
                {renderParagraphs(longBio)}
              </div>
              
              {!isMobile && (
                <div style={styles.fullBioSidebar}>
                  <img 
                    src={profileImage}
                    alt="Dietitian Karpagam"
                    style={styles.sidebarImage}
                  />
                  <div style={styles.credentialsBox}>
                    <h3 style={styles.credentialsTitle}>Credentials</h3>
                    <div style={styles.credentialsList}>
                      <div style={styles.credentialItem}>
                        <span style={styles.credentialBullet}>•</span>
                        <span>M.Sc. Clinical Nutrition (SRIHER)</span>
                      </div>
                      <div style={styles.credentialItem}>
                        <span style={styles.credentialBullet}>•</span>
                        <span>Apollo Hospitals Experience</span>
                      </div>
                      <div style={styles.credentialItem}>
                        <span style={styles.credentialBullet}>•</span>
                        <span>6+ Years Clinical Practice</span>
                      </div>
                      <div style={styles.credentialItem}>
                        <span style={styles.credentialBullet}>•</span>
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
      <section id="specializations" style={styles.specializationsSection}>
        <div style={styles.specializationsContainer}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Areas of Expertise</h2>
            <div style={{...styles.titleUnderline, margin: '0 auto'}}></div>
          </div>
          
          <div style={{...styles.specializationsGrid, ...(isMobile ? styles.specializationsGridMobile : {})}}>
            {specializations.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    ...styles.specializationCard,
                    ...(hoveredCard === idx ? styles.specializationCardHover : {})
                  }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div style={styles.cardIcon}>
                    <IconComponent />
                  </div>
                  <h3 style={styles.cardTitle}>{item.title}</h3>
                  <p style={styles.cardDesc}>{item.desc}</p>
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
