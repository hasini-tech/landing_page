import React, { useState, useEffect } from 'react';
import EnquiryForm from './EnquiryForm.js';
import { FaArrowLeft, FaHome, FaPhoneAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const EnquiryPage = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Small delay to show form after mount for better UX
    const timer = setTimeout(() => {
      setShowForm(true);
    }, 100);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };

  const handleGoHome = () => {
    navigate('/'); // Navigate to home page
  };

  const handleContactClick = () => {
    navigate('/contact'); // Navigate to contact page
  };

  return (
    <div className="enquiry-page">
      {/* Mobile Header - Only shown on mobile */}
      {isMobile && (
        <header className="mobile-header">
          <button 
            className="back-button"
            onClick={handleGoBack}
            aria-label="Go back"
          >
            <FaArrowLeft />
          </button>
          
          <div className="header-title">
            <h1>Book Consultation</h1>
            <p className="header-subtitle">Fill the form to get started</p>
          </div>
          
          <button 
            className="home-button"
            onClick={handleGoHome}
            aria-label="Go to home"
          >
            <FaHome />
          </button>
        </header>
      )}

      {/* Desktop Header - Only shown on desktop */}
      {!isMobile && (
        <header className="desktop-header">
          <div className="desktop-header-content">
            <div className="logo-section">
              <div className="logo-circle">KW</div>
              <div>
                <h1 className="desktop-title">Karps Wellness</h1>
                <p className="desktop-subtitle">Nutrition Consultation Booking</p>
              </div>
            </div>
            
            <div className="header-actions">
              <button 
                className="desktop-home-button"
                onClick={handleGoHome}
              >
                <FaHome /> Back to Home
              </button>
              <button 
                className="desktop-contact-button"
                onClick={handleContactClick}
              >
                <FaPhoneAlt /> Contact Us
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="page-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className={`hero-text ${showForm ? 'visible' : ''}`}>
              <span className="hero-badge">Get Started</span>
              <h2 className="hero-title">
                Start Your <span className="highlight">Wellness Journey</span> Today
              </h2>
              <p className="hero-description">
                Fill out our comprehensive enquiry form to help us understand your health goals 
                and provide personalized nutrition guidance tailored just for you.
              </p>
              
              <div className="benefits-list">
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <span className="benefit-text">Personalized diet plans</span>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <span className="benefit-text">Science-based nutrition</span>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <span className="benefit-text">Expert guidance</span>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <span className="benefit-text">Sustainable results</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className={`form-section ${showForm ? 'visible' : ''}`}>
          <div className="form-container">
            <div className="form-header">
              <h3 className="form-section-title">
                <span className="form-title-number">01</span>
                Complete Your Details
              </h3>
              <p className="form-instructions">
                Please fill in all required fields (*) to help us create the best plan for you.
                All information is kept confidential.
              </p>
            </div>
            
            <EnquiryForm isOpen={true} onClose={handleGoBack} />
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="contact-info-section">
          <div className="contact-info-container">
            <h3 className="contact-info-title">Need Help?</h3>
            <p className="contact-info-text">
              If you have any questions or need assistance filling out the form, 
              our team is here to help.
            </p>
            
            <div className="contact-options">
              <div className="contact-option">
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 90031 49989</p>
                </div>
              </div>
              
              <div className="contact-option">
                <div className="contact-icon">✉️</div>
                <div>
                  <h4>Email Us</h4>
                  <p>Karpagamdietitian@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-option">
                <div className="contact-icon">⏰</div>
                <div>
                  <h4>Response Time</h4>
                  <p>Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="page-footer">
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} Karps Wellness. All rights reserved.
          </p>
          <p className="footer-note">
            Your health and privacy are our top priority.
          </p>
        </div>
      </footer>

      <style jsx>{`
        /* Base Styles */
        .enquiry-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0f9ff 0%, #f0fdf4 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
        }

        /* Mobile Header */
        .mobile-header {
          position: sticky;
          top: 0;
          background: white;
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          z-index: 100;
        }

        .back-button, .home-button {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #4b5563;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .back-button:hover, .home-button:hover {
          background: #f1f5f9;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .header-title {
          flex: 1;
          text-align: center;
          padding: 0 12px;
        }

        .header-title h1 {
          font-size: 18px;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          line-height: 1.3;
        }

        .header-subtitle {
          font-size: 12px;
          color: #6b7280;
          margin: 4px 0 0;
        }

        /* Desktop Header */
        .desktop-header {
          background: linear-gradient(135deg, #009e69 0%, #007a52 100%);
          padding: 20px 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .desktop-header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .logo-circle {
          width: 48px;
          height: 48px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #009e69;
          font-size: 18px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .desktop-title {
          font-size: 24px;
          font-weight: 700;
          color: white;
          margin: 0;
          line-height: 1.2;
        }

        .desktop-subtitle {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
          margin: 4px 0 0;
        }

        .header-actions {
          display: flex;
          gap: 12px;
        }

        .desktop-home-button, .desktop-contact-button {
          padding: 12px 24px;
          border-radius: 30px;
          border: none;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .desktop-home-button {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .desktop-home-button:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .desktop-contact-button {
          background: white;
          color: #009e69;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .desktop-contact-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }

        /* Main Content */
        .page-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        /* Hero Section */
        .hero-section {
          margin: 20px 0 40px;
        }

        .hero-content {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
          position: relative;
          overflow: hidden;
        }

        .hero-content::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, #e0f2f1 0%, #d1fae5 100%);
          border-radius: 0 0 0 100%;
          opacity: 0.5;
        }

        .hero-text {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
          position: relative;
          z-index: 1;
        }

        .hero-text.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-badge {
          display: inline-block;
          background: linear-gradient(135deg, #e0f2f1 0%, #d1fae5 100%);
          color: #009e69;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 20px;
          letter-spacing: 0.5px;
        }

        .hero-title {
          font-size: 36px;
          font-weight: 800;
          color: #1f2937;
          margin: 0 0 16px;
          line-height: 1.2;
        }

        .hero-title .highlight {
          background: linear-gradient(135deg, #009e69 0%, #007a52 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 18px;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 32px;
          max-width: 600px;
        }

        .benefits-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-top: 32px;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .benefit-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #009e69 0%, #007a52 100%);
          color: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
        }

        .benefit-text {
          font-size: 16px;
          font-weight: 500;
          color: #374151;
        }

        /* Form Section */
        .form-section {
          margin: 40px 0;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s;
        }

        .form-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .form-container {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
        }

        .form-header {
          padding: 32px 32px 0;
          background: linear-gradient(135deg, #f8fafc 0%, #f0fdf4 100%);
          border-bottom: 2px solid #e5e7eb;
        }

        .form-section-title {
          font-size: 24px;
          font-weight: 700;
          color: #1f2937;
          margin: 0 0 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .form-title-number {
          background: linear-gradient(135deg, #009e69 0%, #007a52 100%);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: 700;
        }

        .form-instructions {
          color: #6b7280;
          font-size: 15px;
          line-height: 1.5;
          margin-bottom: 24px;
        }

        /* Contact Info Section */
        .contact-info-section {
          margin: 60px 0 40px;
        }

        .contact-info-container {
          background: linear-gradient(135deg, #009e69 0%, #007a52 100%);
          border-radius: 20px;
          padding: 40px;
          color: white;
          text-align: center;
        }

        .contact-info-title {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 16px;
        }

        .contact-info-text {
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 32px;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .contact-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
          margin-top: 32px;
        }

        .contact-option {
          background: rgba(255, 255, 255, 0.1);
          padding: 24px;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          transition: transform 0.3s ease;
        }

        .contact-option:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.15);
        }

        .contact-icon {
          font-size: 32px;
          margin-bottom: 8px;
        }

        .contact-option h4 {
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .contact-option p {
          font-size: 15px;
          margin: 0;
          opacity: 0.9;
        }

        /* Footer */
        .page-footer {
          background: white;
          padding: 24px 20px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-text {
          color: #6b7280;
          font-size: 14px;
          margin: 0 0 8px;
        }

        .footer-note {
          color: #9ca3af;
          font-size: 13px;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .page-content {
            padding: 16px;
          }

          .hero-section {
            margin: 16px 0 32px;
          }

          .hero-content {
            padding: 24px;
            border-radius: 16px;
          }

          .hero-title {
            font-size: 28px;
          }

          .hero-description {
            font-size: 16px;
          }

          .benefits-list {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .form-header {
            padding: 24px 24px 0;
          }

          .form-section-title {
            font-size: 20px;
          }

          .form-title-number {
            width: 36px;
            height: 36px;
            font-size: 16px;
          }

          .form-instructions {
            font-size: 14px;
          }

          .contact-info-section {
            margin: 40px 0 32px;
          }

          .contact-info-container {
            padding: 24px;
            border-radius: 16px;
          }

          .contact-info-title {
            font-size: 24px;
          }

          .contact-info-text {
            font-size: 15px;
          }

          .contact-options {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .contact-option {
            padding: 20px;
          }

          .desktop-header {
            display: none;
          }
        }

        @media (min-width: 769px) {
          .mobile-header {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 24px;
          }

          .hero-description {
            font-size: 15px;
          }

          .form-header {
            padding: 20px 20px 0;
          }

          .form-section-title {
            font-size: 18px;
          }

          .contact-info-title {
            font-size: 22px;
          }

          .contact-info-text {
            font-size: 14px;
          }

          .contact-option {
            padding: 16px;
          }
        }

        /* Small mobile devices */
        @media (max-width: 360px) {
          .hero-title {
            font-size: 22px;
          }

          .benefit-text {
            font-size: 14px;
          }

          .form-section-title {
            font-size: 16px;
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }

          .contact-info-title {
            font-size: 20px;
          }
        }

        /* Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Accessibility */
        button:focus-visible {
          outline: 2px solid #009e69;
          outline-offset: 2px;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default EnquiryPage;