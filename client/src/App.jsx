import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your components
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MeetTheDoctor from './components/MeetTheDoctor';
import Pricing from './components/Pricing.jsx';
import Footer from './components/Footer.jsx';
import TermsAndConditions from './components/TermsAndConditions.jsx';
import EnquiryForm from './components/EnquiryForm.js';
import ContactSection from './components/ContactSection.jsx'; 
import ContactPage from './components/ContactPage.jsx'; // Import ContactPage
import AboutUs from './components/AboutUs.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';

// A component for your main page content
const HomePage = ({ onOpenEnquiryForm }) => (
  <>
    <Hero onOpenEnquiryForm={onOpenEnquiryForm} />
    <MeetTheDoctor onOpenEnquiryForm={onOpenEnquiryForm} />
    <ReviewsSection onOpenEnquiryForm={onOpenEnquiryForm} />
    <Pricing onOpenEnquiryForm={onOpenEnquiryForm} />
    <ContactSection onOpenEnquiryForm={onOpenEnquiryForm} />
  </>
);

function App() {
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);

  const handleOpenEnquiryForm = () => {
    setShowEnquiryForm(true);
  };

  const handleCloseEnquiryForm = () => {
    setShowEnquiryForm(false);
  };

  return (
    <Router>
      <div>
        <Header onOpenEnquiryForm={handleOpenEnquiryForm} />
        <main>
          <Routes>
            {/* Route for the main landing page */}
            <Route 
              path="/" 
              element={<HomePage onOpenEnquiryForm={handleOpenEnquiryForm} />} 
            />
            
            {/* Route for the About Us page */}
            <Route 
              path="/about" 
              element={<AboutUs onOpenEnquiryForm={handleOpenEnquiryForm} />} 
            />
            
            {/* Route for the Contact page */}
            <Route 
              path="/contact" 
              element={<ContactPage onOpenEnquiryForm={handleOpenEnquiryForm} />} 
            />
            
            {/* Route for the Terms and Conditions page */}
            <Route path="/terms" element={<TermsAndConditions />} />
          </Routes>
        </main>
        <Footer onOpenEnquiryForm={handleOpenEnquiryForm} />
        
        {/* Enquiry Form Pop-up */}
        <EnquiryForm 
          isOpen={showEnquiryForm} 
          onClose={handleCloseEnquiryForm} 
        />
      </div>
    </Router>
  );
}




export default App;