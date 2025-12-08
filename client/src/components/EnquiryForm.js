import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';

const EnquiryForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    enquiringFor: '',
    relation: '',
    fullName: '',
    age: '',
    gender: '',
    contactNumber: '',
    email: '',
    location: '',
    occupation: '',
    goals: {
      weightLoss: false,
      weightGain: false,
      pcos: false,
      diabetes: false,
      thyroid: false,
      cholesterol: false,
      hypertension: false,
      pregnancy: false,
      childNutrition: false,
      generalWellness: false,
    },
    otherGoal: '',
    height: '',
    currentWeight: '',
    waistCircumference: '',
    hipCircumference: '',
    medicalConditions: '',
    consultationMode: '',
    howDidYouHear: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [formErrors, setFormErrors] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  const nutritionGoals = [
    { key: 'weightLoss', label: 'Weight loss' },
    { key: 'weightGain', label: 'Weight gain' },
    { key: 'pcos', label: 'PCOS / PCOD management' },
    { key: 'diabetes', label: 'Diabetes / Blood sugar control' },
    { key: 'thyroid', label: 'Thyroid management' },
    { key: 'cholesterol', label: 'Cholesterol / Lipid management' },
    { key: 'hypertension', label: 'Hypertension / BP management' },
    { key: 'pregnancy', label: 'Pre-conception / Pregnancy nutrition' },
    { key: 'childNutrition', label: 'Child nutrition' },
    { key: 'generalWellness', label: 'General wellness / Healthy eating' },
  ];

  const referralOptions = [
    "Google",
    "Instagram",
    "Facebook",
    "Referral",
    "Doctor",
    "Other",
  ];

  const PRIMARY_COLOR = '#009e69';
  const DARK_COLOR = '#007a52';
  const ERROR_COLOR = '#dc2626';

  // Check screen size on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handle body overflow when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName?.trim()) errors.fullName = 'Full name is required';
    if (!formData.age || formData.age < 1 || formData.age > 120) errors.age = 'Please enter a valid age';
    if (!formData.gender) errors.gender = 'Please select gender';
    if (!formData.contactNumber?.trim()) errors.contactNumber = 'Contact number is required';
    if (!formData.location?.trim()) errors.location = 'Location is required';
    if (!formData.occupation?.trim()) errors.occupation = 'Occupation is required';
    if (!formData.height || formData.height < 50 || formData.height > 250) errors.height = 'Please enter a valid height';
    if (!formData.currentWeight || formData.currentWeight < 10 || formData.currentWeight > 300) errors.currentWeight = 'Please enter a valid weight';
    if (!formData.consultationMode) errors.consultationMode = 'Please select consultation mode';
    if (!formData.howDidYouHear) errors.howDidYouHear = 'Please select how you heard about us';

    const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
    if (formData.contactNumber && !phoneRegex.test(formData.contactNumber.replace(/\s/g, ''))) {
      errors.contactNumber = 'Please enter a valid phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      goals: { ...formData.goals, [name]: checked },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const firstErrorField = Object.keys(formErrors)[0];
      const element = document.getElementById(firstErrorField);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedGoals = Object.keys(formData.goals)
        .filter((key) => formData.goals[key])
        .map(key => key.replace(/([A-Z])/g, ' $1').trim());

      const finalGoals = formData.otherGoal
        ? [...selectedGoals, formData.otherGoal]
        : selectedGoals;

      const submissionData = { ...formData, goals: finalGoals };

      if (!isOnline) {
        const pendingSubmissions = JSON.parse(localStorage.getItem('pendingEnquiries') || '[]');
        const submissionWithTimestamp = {
          ...formData,
          timestamp: new Date().toISOString(),
          id: Date.now().toString()
        };
        pendingSubmissions.push(submissionWithTimestamp);
        localStorage.setItem('pendingEnquiries', JSON.stringify(pendingSubmissions));
        setShowSuccessPopup(true);
      } else {
        await axios.post("http://localhost:5000/api/enquiries", submissionData);
        setShowSuccessPopup(true);
        resetForm();
      }
    } catch (err) {
      console.error(err);
      if (!isOnline) {
        const pendingSubmissions = JSON.parse(localStorage.getItem('pendingEnquiries') || '[]');
        const submissionWithTimestamp = {
          ...formData,
          timestamp: new Date().toISOString(),
          id: Date.now().toString()
        };
        pendingSubmissions.push(submissionWithTimestamp);
        localStorage.setItem('pendingEnquiries', JSON.stringify(pendingSubmissions));
        setShowSuccessPopup(true);
      } else {
        alert("Failed to submit your enquiry. Please try again later.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      enquiringFor: '',
      relation: '',
      fullName: '',
      age: '',
      gender: '',
      contactNumber: '',
      email: '',
      location: '',
      occupation: '',
      goals: {
        weightLoss: false,
        weightGain: false,
        pcos: false,
        diabetes: false,
        thyroid: false,
        cholesterol: false,
        hypertension: false,
        pregnancy: false,
        childNutrition: false,
        generalWellness: false,
      },
      otherGoal: '',
      height: '',
      currentWeight: '',
      waistCircumference: '',
      hipCircumference: '',
      medicalConditions: '',
      consultationMode: '',
      howDidYouHear: '',
    });
    setFormErrors({});
  };

  const closePopup = () => {
    setShowSuccessPopup(false);
    resetForm();
    onClose();
  };

  const CustomCheckbox = ({ name, checked, onChange }) => (
    <div className={`custom-checkbox ${checked ? 'checked' : ''}`}>
      <input 
        type="checkbox" 
        name={name} 
        checked={checked} 
        onChange={onChange} 
        className="checkbox-input"
      />
      {checked && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      )}
    </div>
  );

  const CustomRadio = ({ checked }) => (
    <div className={`custom-radio ${checked ? 'checked' : ''}`}>
      {checked && <div className="radio-inner" />}
    </div>
  );

  if (!isOpen) return null;

  return (
    <>
      <div className="enquiry-overlay" onClick={onClose}>
        <div className="enquiry-container" onClick={e => e.stopPropagation()}>
          <div className="enquiry-header">
            <div className="header-content">
              <h2 className="header-title">Client Enquiry Form</h2>
              <p className="header-subtitle">Help us understand your health goals</p>
            </div>
            <button 
              className="close-button" 
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="enquiry-form-container">
            {!isOnline && (
              <div className="offline-indicator">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                You are offline. Form will be saved and submitted when online.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Section 1: Basic Information */}
              <div className="form-section">
                <div className="section-header">
                  <div className="section-number">1</div>
                  <h3 className="section-title">Basic Information</h3>
                </div>

                <div className="form-group">
                  <label className="form-label">Are you enquiring for</label>
                  <div className={`radio-group ${isMobile ? 'mobile' : ''}`}>
                    {['Yourself', 'Someone else'].map(option => (
                      <label 
                        key={option} 
                        className={`radio-label ${formData.enquiringFor === option ? 'selected' : ''}`}
                      >
                        <input 
                          type="radio" 
                          name="enquiringFor" 
                          value={option} 
                          onChange={handleChange} 
                          checked={formData.enquiringFor === option}
                          className="radio-input"
                        /> 
                        <CustomRadio checked={formData.enquiringFor === option} />
                        <span className="radio-text">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {formData.enquiringFor === 'Someone else' && (
                  <div className="form-group">
                    <label htmlFor="relation" className="form-label">Your relation to the patient</label>
                    <input 
                      type="text" 
                      name="relation" 
                      id="relation"
                      className="form-input"
                      value={formData.relation} 
                      onChange={handleChange} 
                      placeholder="e.g., spouse, parent, child"
                    />
                  </div>
                )}
              </div>

              {/* Section 2: Personal Details */}
              <div className="form-section">
                <div className="section-header">
                  <div className="section-number">2</div>
                  <h3 className="section-title">Personal Details</h3>
                </div>

                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName" 
                    id="fullName"
                    className={`form-input ${formErrors.fullName ? 'error' : ''}`}
                    value={formData.fullName} 
                    onChange={handleChange} 
                    placeholder="Enter your full name"
                  />
                  {formErrors.fullName && <span className="error-text">⚠ {formErrors.fullName}</span>}
                </div>

                <div className={`form-row ${isMobile ? 'mobile' : ''}`}>
                  <div className="form-group">
                    <label htmlFor="age" className="form-label">Age *</label>
                    <input 
                      type="number" 
                      name="age" 
                      id="age"
                      className={`form-input ${formErrors.age ? 'error' : ''}`}
                      value={formData.age} 
                      onChange={handleChange} 
                      placeholder="e.g., 32"
                    />
                    {formErrors.age && <span className="error-text">⚠ {formErrors.age}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Gender *</label>
                    <div className={`radio-group ${isMobile ? 'mobile' : ''}`}>
                      {['Female', 'Male', 'Other'].map(option => (
                        <label 
                          key={option} 
                          className={`radio-label ${formData.gender === option ? 'selected' : ''}`}
                        >
                          <input 
                            type="radio" 
                            name="gender" 
                            value={option} 
                            onChange={handleChange} 
                            checked={formData.gender === option}
                            className="radio-input"
                          /> 
                          <CustomRadio checked={formData.gender === option} />
                          <span className="radio-text">{option}</span>
                        </label>
                      ))}
                    </div>
                    {formErrors.gender && <span className="error-text">⚠ {formErrors.gender}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contactNumber" className="form-label">WhatsApp / Contact Number *</label>
                  <span className="form-sublabel">We'll use this for communication and updates</span>
                  <input 
                    type="tel" 
                    name="contactNumber" 
                    id="contactNumber"
                    className={`form-input ${formErrors.contactNumber ? 'error' : ''}`}
                    value={formData.contactNumber} 
                    onChange={handleChange} 
                    placeholder="e.g., +91 98765 43210"
                  />
                  {formErrors.contactNumber && <span className="error-text">⚠ {formErrors.contactNumber}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <span className="form-sublabel">Optional - For detailed reports and updates</span>
                  <input 
                    type="email" 
                    name="email" 
                    id="email"
                    className={`form-input ${formErrors.email ? 'error' : ''}`}
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="e.g., name@example.com"
                  />
                  {formErrors.email && <span className="error-text">⚠ {formErrors.email}</span>}
                </div>

                <div className={`form-row ${isMobile ? 'mobile' : ''}`}>
                  <div className="form-group">
                    <label htmlFor="location" className="form-label">City / Location *</label>
                    <input 
                      type="text" 
                      name="location" 
                      id="location"
                      className={`form-input ${formErrors.location ? 'error' : ''}`}
                      value={formData.location} 
                      onChange={handleChange} 
                      placeholder="e.g., Mumbai, India"
                    />
                    {formErrors.location && <span className="error-text">⚠ {formErrors.location}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="occupation" className="form-label">Occupation *</label>
                    <input 
                      type="text" 
                      name="occupation" 
                      id="occupation"
                      className={`form-input ${formErrors.occupation ? 'error' : ''}`}
                      value={formData.occupation} 
                      onChange={handleChange} 
                      placeholder="e.g., Software Engineer"
                    />
                    {formErrors.occupation && <span className="error-text">⚠ {formErrors.occupation}</span>}
                  </div>
                </div>
              </div>

              {/* Section 3: Health Goals */}
              <div className="form-section">
                <div className="section-header">
                  <div className="section-number">3</div>
                  <h3 className="section-title">Health & Nutrition Goals</h3>
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Nutrition Concern / Goal</label>
                  <span className="form-sublabel">Select all that apply</span>
                  <div className={`checkbox-group ${isMobile ? 'mobile' : ''}`}>
                    {nutritionGoals.map(goal => (
                      <label 
                        key={goal.key} 
                        className={`checkbox-label ${formData.goals[goal.key] ? 'selected' : ''}`}
                      >
                        <CustomCheckbox 
                          name={goal.key} 
                          checked={formData.goals[goal.key]} 
                          onChange={handleCheckboxChange} 
                        />
                        <span className="checkbox-text">{goal.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="otherGoal" className="form-label">Other Goal</label>
                  <span className="form-sublabel">If your goal isn't listed above, describe it here</span>
                  <input 
                    type="text" 
                    name="otherGoal" 
                    id="otherGoal"
                    className="form-input"
                    value={formData.otherGoal} 
                    onChange={handleChange} 
                    placeholder="e.g., Improve energy levels"
                  />
                </div>
              </div>

              {/* Section 4: Body Measurements */}
              <div className="form-section">
                <div className="section-header">
                  <div className="section-number">4</div>
                  <h3 className="section-title">Body Measurements</h3>
                </div>

                <div className="form-group">
                  <label className="form-label">Height & Weight *</label>
                  <div className={`form-row ${isMobile ? 'mobile' : ''}`}>
                    <input 
                      type="number" 
                      name="height" 
                      id="height"
                      className={`form-input ${formErrors.height ? 'error' : ''}`}
                      value={formData.height} 
                      onChange={handleChange} 
                      placeholder="Height in cm, e.g., 170"
                    />
                    <input 
                      type="number" 
                      name="currentWeight" 
                      id="currentWeight"
                      className={`form-input ${formErrors.currentWeight ? 'error' : ''}`}
                      value={formData.currentWeight} 
                      onChange={handleChange} 
                      placeholder="Weight in kg, e.g., 65"
                    />
                  </div>
                  <div className="error-row">
                    {formErrors.height && <span className="error-text">⚠ {formErrors.height}</span>}
                    {formErrors.currentWeight && <span className="error-text">⚠ {formErrors.currentWeight}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Waist & Hip Circumference</label>
                  <span className="form-sublabel">Optional - Helps in accurate health assessment</span>
                  <div className={`form-row ${isMobile ? 'mobile' : ''}`}>
                    <input 
                      type="number" 
                      name="waistCircumference" 
                      id="waistCircumference"
                      className="form-input"
                      value={formData.waistCircumference} 
                      onChange={handleChange} 
                      placeholder="Waist in cm, e.g., 80"
                    />
                    <input 
                      type="number" 
                      name="hipCircumference" 
                      id="hipCircumference"
                      className="form-input"
                      value={formData.hipCircumference} 
                      onChange={handleChange} 
                      placeholder="Hip in cm, e.g., 95"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="medicalConditions" className="form-label">Medical Conditions & Medications</label>
                  <span className="form-sublabel">Optional - Please list any existing health issues, allergies, or current medications</span>
                  <textarea 
                    name="medicalConditions" 
                    id="medicalConditions"
                    rows="4"
                    className="form-textarea"
                    value={formData.medicalConditions} 
                    onChange={handleChange}
                    placeholder="e.g., Allergies: peanuts, shellfish; Medications: thyroid medication, blood pressure pills"
                  ></textarea>
                </div>
              </div>

              {/* Section 5: Consultation Details */}
              <div className="form-section">
                <div className="section-header">
                  <div className="section-number">5</div>
                  <h3 className="section-title">Consultation Preferences</h3>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred consultation mode *</label>
                  <div className={`radio-group ${isMobile ? 'mobile' : ''}`}>
                    {[
                      { value: 'Online', label: 'Online (Video/Call)' },
                      { value: 'Zoom Meet', label: 'Zoom Meet' }
                    ].map(option => (
                      <label 
                        key={option.value} 
                        className={`radio-label ${formData.consultationMode === option.value ? 'selected' : ''}`}
                      >
                        <input 
                          type="radio" 
                          name="consultationMode" 
                          value={option.value} 
                          onChange={handleChange} 
                          checked={formData.consultationMode === option.value}
                          className="radio-input"
                        /> 
                        <CustomRadio checked={formData.consultationMode === option.value} />
                        <span className="radio-text">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {formErrors.consultationMode && <span className="error-text">⚠ {formErrors.consultationMode}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">How did you hear about us? *</label>
                  <div className={`radio-group ${isMobile ? 'mobile' : ''}`}>
                    {referralOptions.map(option => (
                      <label 
                        key={option} 
                        className={`radio-label ${formData.howDidYouHear === option ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="howDidYouHear"
                          value={option}
                          checked={formData.howDidYouHear === option}
                          onChange={handleChange}
                          className="radio-input"
                        />
                        <CustomRadio checked={formData.howDidYouHear === option} />
                        <span className="radio-text">{option}</span>
                      </label>
                    ))}
                  </div>
                  {formErrors.howDidYouHear && <span className="error-text">⚠ {formErrors.howDidYouHear}</span>}
                </div>
              </div>

              {/* Interactive Hover Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`interactive-button ${isSubmitting ? 'disabled' : ''}`}
              >
                <div className="button-inner">
                  <div className="button-dot"></div>
                  <span className="button-text">
                    {isSubmitting ? (
                      <>
                        <div className="loading-spinner"></div>
                        {!isOnline ? 'Saving Locally...' : 'Processing...'}
                      </>
                    ) : (
                      !isOnline ? 'Save Form (Offline)' : 'Submit Enquiry'
                    )}
                  </span>
                </div>
                <div className="button-overlay">
                  <span>{!isOnline ? 'Save Form (Offline)' : 'Submit Enquiry'}</span>
                  <ArrowRight className="arrow-icon" />
                </div>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="success-popup-overlay">
          <div className="success-popup-content">
            <div className="success-icon-container">
              <svg style={{ width: '32px', height: '32px', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 className="success-popup-title">
              {!isOnline ? 'Form Saved!' : 'Thank You!'}
            </h3>
            <p className="success-popup-message">
              {!isOnline 
                ? 'Your form has been saved locally and will be automatically submitted when you are back online.' 
                : 'Your enquiry has been submitted successfully! Our team will get back to you shortly.'
              }
            </p>
            <button
              onClick={closePopup}
              className="success-popup-button"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        /* Base Styles */
        * {
          box-sizing: border-box;
        }

        /* Overlay */
        .enquiry-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          z-index: 9999;
          padding: 0;
          overflow-y: auto;
          animation: fadeIn 0.3s ease;
          -webkit-overflow-scrolling: touch;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Container */
        .enquiry-container {
          width: 100%;
          max-width: 900px;
          background: white;
          border-radius: 0;
          position: relative;
          animation: slideUp 0.3s ease;
          min-height: 100vh;
          margin: 0;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Header */
        .enquiry-header {
          position: sticky;
          top: 0;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 100;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          flex: 1;
          min-width: 0;
        }

        .header-title {
          font-weight: 700;
          font-size: 24px;
          color: white;
          margin: 0;
          line-height: 1.3;
        }

        .header-subtitle {
          color: rgba(255, 255, 255, 0.9);
          font-size: 14px;
          margin: 6px 0 0;
          font-weight: 400;
        }

        .close-button {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
          margin-left: 12px;
        }

        .close-button:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Form Container */
        .enquiry-form-container {
          padding: 24px 20px;
        }

        /* Offline Indicator */
        .offline-indicator {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          color: #92400e;
          padding: 14px 16px;
          border-radius: 10px;
          margin-bottom: 20px;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
          border: 2px solid #fbbf24;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        /* Sections */
        .form-section {
          margin-bottom: 32px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 2px solid #e5e7eb;
        }

        .section-number {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
        }

        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          line-height: 1.4;
        }

        /* Form Groups */
        .form-group {
          margin-bottom: 20px;
        }

        .form-label {
          display: block;
          font-size: 15px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 8px;
        }

        .form-sublabel {
          font-size: 13px;
          color: #6b7280;
          font-weight: 400;
          display: block;
          margin-bottom: 10px;
          line-height: 1.4;
        }

        /* Form Rows */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-row.mobile {
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .error-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 8px;
        }

        /* Inputs */
        .form-input,
        .form-textarea {
          width: 100%;
          padding: 14px 16px;
          font-family: inherit;
          outline: none;
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          transition: all 0.2s ease;
          font-size: 16px;
          color: #1f2937;
          -webkit-appearance: none;
        }

        .form-input.error,
        .form-textarea.error {
          border-color: ${ERROR_COLOR};
          background: #fef2f2;
        }

        .form-input:focus,
        .form-textarea:focus {
          border-color: ${DARK_COLOR};
          background: white;
          box-shadow: 0 0 0 3px rgba(0, 158, 105, 0.1);
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.5;
        }

        .error-text {
          color: ${ERROR_COLOR};
          font-size: 13px;
          margin-top: 4px;
          display: flex;
          align-items: center;
          gap: 6px;
          flex: 1;
          min-width: 0;
        }

        /* Radio Groups */
        .radio-group {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 10px;
          margin-top: 8px;
        }

        .radio-group.mobile {
          grid-template-columns: 1fr;
          gap: 8px;
        }

        .radio-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          color: #374151;
          cursor: pointer;
          padding: 14px 16px;
          border-radius: 10px;
          background: white;
          border: 2px solid #e5e7eb;
          transition: all 0.2s ease;
          min-height: 56px;
        }

        .radio-label.selected {
          border-color: ${DARK_COLOR};
          background: #f0fdf4;
        }

        .radio-input {
          display: none;
        }

        .radio-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Checkbox Groups */
        .checkbox-group {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 10px;
          margin-top: 8px;
        }

        .checkbox-group.mobile {
          grid-template-columns: 1fr;
          gap: 8px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          color: #374151;
          cursor: pointer;
          padding: 14px 16px;
          border-radius: 10px;
          background: white;
          border: 2px solid #e5e7eb;
          transition: all 0.2s ease;
          min-height: 56px;
        }

        .checkbox-label.selected {
          border-color: ${DARK_COLOR};
          background: #f0fdf4;
        }

        /* Custom Checkbox */
        .custom-checkbox {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: white;
          border: 2px solid #d1d5db;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          position: relative;
        }

        .custom-checkbox.checked {
          background: ${PRIMARY_COLOR};
          border-color: ${DARK_COLOR};
        }

        .checkbox-input {
          position: absolute;
          opacity: 0;
          cursor: pointer;
          width: 100%;
          height: 100%;
          margin: 0;
        }

        /* Custom Radio */
        .custom-radio {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #d1d5db;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
          position: relative;
        }

        .custom-radio.checked {
          border-color: ${DARK_COLOR};
        }

        .custom-radio.checked .radio-inner {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
        }

        /* Interactive Button */
        .interactive-button {
          position: relative;
          width: 100%;
          height: 60px;
          border: none;
          border-radius: 9999px;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
          color: white;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 158, 105, 0.25);
          margin-top: 10px;
          padding: 0;
        }

        .interactive-button.disabled {
          background: #d1d5db;
          color: #9ca3af;
          cursor: not-allowed;
          transform: none !important;
          box-shadow: none !important;
        }

        .interactive-button.disabled .button-dot {
          background: #9ca3af !important;
          transform: scale(1) !important;
        }

        .interactive-button.disabled .button-inner .button-text,
        .interactive-button.disabled .button-overlay {
          opacity: 0.5;
        }

        .interactive-button:not(.disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 158, 105, 0.35);
        }

        .button-inner {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s ease;
          padding: 0 20px;
          z-index: 2;
        }

        .interactive-button:not(.disabled):hover .button-inner {
          transform: translateX(-12px);
          opacity: 0;
        }

        .button-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: white;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .interactive-button:not(.disabled):hover .button-dot {
          transform: scale(100);
        }

        .button-text {
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s ease;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .button-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transform: translateX(12px);
          opacity: 0;
          transition: all 0.3s ease;
          color: white;
          z-index: 3;
          padding: 0 20px;
        }

        .interactive-button:not(.disabled):hover .button-overlay {
          transform: translateX(-5px);
          opacity: 1;
        }

        .arrow-icon {
          width: 18px;
          height: 18px;
          transition: all 0.3s ease;
        }

        .loading-spinner {
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top: 3px solid white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          animation: spin 1s linear infinite;
          flex-shrink: 0;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Success Popup */
        .success-popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        .success-popup-content {
          width: 100%;
          max-width: 400px;
          background: white;
          border-radius: 20px;
          padding: 32px 24px;
          text-align: center;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
          animation: popIn 0.3s ease;
        }

        @keyframes popIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .success-icon-container {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 10px 30px rgba(0, 158, 105, 0.3);
        }

        .success-popup-title {
          font-size: 22px;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .success-popup-message {
          color: #6b7280;
          margin-bottom: 24px;
          font-size: 15px;
          line-height: 1.6;
        }

        .success-popup-button {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%);
          color: white;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 158, 105, 0.25);
        }

        .success-popup-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 158, 105, 0.35);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .enquiry-container {
            border-radius: 0;
            max-width: 100%;
            height: 100vh;
            margin: 0;
            overflow-y: auto;
          }

          .enquiry-header {
            padding: 16px;
          }

          .header-title {
            font-size: 20px;
          }

          .header-subtitle {
            font-size: 13px;
          }

          .close-button {
            width: 36px;
            height: 36px;
            font-size: 20px;
          }

          .enquiry-form-container {
            padding: 20px 16px;
          }

          .section-title {
            font-size: 17px;
          }

          .form-label {
            font-size: 14px;
          }

          .form-sublabel {
            font-size: 12px;
          }

          .form-input,
          .form-textarea {
            padding: 16px;
            font-size: 16px;
          }

          .radio-label,
          .checkbox-label {
            padding: 12px 14px;
            font-size: 14px;
            min-height: 52px;
          }

          .checkbox-group.mobile .checkbox-label {
            white-space: normal;
            word-wrap: break-word;
          }

          .radio-text,
          .checkbox-text {
            white-space: normal;
            word-wrap: break-word;
          }

          .interactive-button {
            height: 56px;
            font-size: 15px;
          }

          .button-inner,
          .button-overlay {
            padding: 0 16px;
          }

          .success-popup-content {
            padding: 28px 20px;
            margin: 0 16px;
          }

          .success-popup-title {
            font-size: 20px;
          }

          .success-popup-message {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .enquiry-header {
            padding: 14px;
          }

          .header-title {
            font-size: 18px;
          }

          .header-subtitle {
            font-size: 12px;
          }

          .enquiry-form-container {
            padding: 16px 14px;
          }

          .section-header {
            gap: 10px;
          }

          .section-number {
            width: 28px;
            height: 28px;
            font-size: 12px;
          }

          .section-title {
            font-size: 16px;
          }

          .form-input,
          .form-textarea {
            padding: 14px;
          }

          .radio-label,
          .checkbox-label {
            padding: 12px;
            min-height: 48px;
          }

          .custom-checkbox {
            width: 20px;
            height: 20px;
          }

          .custom-radio {
            width: 18px;
            height: 18px;
          }

          .interactive-button {
            height: 52px;
            font-size: 14px;
          }

          .button-dot {
            width: 8px;
            height: 8px;
          }

          .arrow-icon {
            width: 16px;
            height: 16px;
          }

          .success-icon-container {
            width: 56px;
            height: 56px;
          }
        }

        /* Small mobile devices */
        @media (max-width: 360px) {
          .header-title {
            font-size: 16px;
          }

          .header-subtitle {
            font-size: 11px;
          }

          .section-title {
            font-size: 15px;
          }

          .form-input,
          .form-textarea {
            padding: 12px;
            font-size: 14px;
          }

          .radio-label,
          .checkbox-label {
            font-size: 13px;
            padding: 10px 12px;
          }

          .interactive-button {
            height: 48px;
            font-size: 13px;
          }
        }

        /* Prevent iOS zoom on input focus */
        @media screen and (max-width: 768px) {
          input[type="text"],
          input[type="tel"],
          input[type="email"],
          input[type="number"],
          textarea {
            font-size: 16px !important;
          }
        }

        /* Scrollbar Styling */
        .enquiry-container::-webkit-scrollbar {
          width: 6px;
        }

        .enquiry-container::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }

        .enquiry-container::-webkit-scrollbar-thumb {
          background: ${PRIMARY_COLOR};
          border-radius: 3px;
        }

        .enquiry-container::-webkit-scrollbar-thumb:hover {
          background: ${DARK_COLOR};
        }
      `}</style>
    </>
  );
};

export default EnquiryForm;