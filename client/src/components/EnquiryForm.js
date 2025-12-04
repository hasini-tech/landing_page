// src/components/EnquiryForm.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- STATIC DATA ---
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

const EnquiryForm = ({ isOpen, onClose }) => {
  // --- STATE MANAGEMENT ---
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

  // Professional color scheme
  const PRIMARY_COLOR = '#009e69';
  const DARK_COLOR = '#007a52';
  const ERROR_COLOR = '#dc2626';
  const LIGHT_BG = '#f8fafb';
  const BORDER_COLOR = '#e5e7eb';

  // --- PWA OFFLINE DETECTION ---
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

  // --- FORM VALIDATION ---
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

  // --- HANDLERS ---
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

  if (!isOpen) return null;

  // --- PROFESSIONAL STYLING ---
  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem',
      overflowY: 'auto',
    },
    container: {
      width: '100%',
      maxWidth: '900px',
      maxHeight: '90vh',
      overflowY: 'auto',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
      position: 'relative',
    },
    header: {
      position: 'sticky',
      top: 0,
      background: 'linear-gradient(135deg, #009e69 0%, #007a52 100%)',
      padding: '1.25rem 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 10,
      borderRadius: '16px 16px 0 0',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    },
    headerContent: {
      flex: 1,
    },
    h2: {
      fontWeight: '700',
      fontSize: '1.5rem',
      color: 'white',
      margin: 0,
      letterSpacing: '-0.02em',
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '0.85rem',
      margin: '0.25rem 0 0',
      fontWeight: '400',
    },
    closeButton: {
      background: 'rgba(255, 255, 255, 0.2)',
      border: 'none',
      fontSize: '1.25rem',
      cursor: 'pointer',
      color: 'white',
      width: '36px',
      height: '36px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
      flexShrink: 0,
    },
    formContainer: {
      padding: '2rem',
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '1.5rem',
      paddingBottom: '0.75rem',
      borderBottom: `2px solid ${BORDER_COLOR}`,
    },
    sectionNumber: {
      width: '32px',
      height: '32px',
      borderRadius: '8px',
      background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%)`,
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      fontSize: '0.9rem',
      flexShrink: 0,
    },
    sectionTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#1f2937',
      margin: 0,
    },
    formGroup: {
      marginBottom: '1.75rem',
    },
    label: {
      display: 'block',
      fontSize: '0.95rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '0.5rem',
    },
    subLabel: {
      fontSize: '0.85rem',
      color: '#6b7280',
      fontWeight: '400',
      display: 'block',
      marginBottom: '0.5rem',
      lineHeight: '1.4',
    },
    errorText: {
      color: ERROR_COLOR,
      fontSize: '0.8rem',
      marginTop: '0.35rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
    },
    input: {
      width: '100%',
      minHeight: '48px',
      padding: '0.75rem 1rem',
      fontFamily: 'inherit',
      outline: 'none',
      background: 'white',
      border: `1.5px solid ${BORDER_COLOR}`,
      borderRadius: '10px',
      transition: 'all 0.2s ease',
      fontSize: '0.95rem',
      color: '#1f2937',
      boxSizing: 'border-box',
    },
    inputError: {
      borderColor: ERROR_COLOR,
      background: '#fef2f2',
    },
    textarea: {
      width: '100%',
      minHeight: '100px',
      padding: '0.75rem 1rem',
      fontFamily: 'inherit',
      outline: 'none',
      background: 'white',
      border: `1.5px solid ${BORDER_COLOR}`,
      borderRadius: '10px',
      transition: 'all 0.2s ease',
      fontSize: '0.95rem',
      color: '#1f2937',
      resize: 'vertical',
      lineHeight: '1.5',
      boxSizing: 'border-box',
    },

    radioGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '0.75rem',
      marginTop: '0.5rem',
    },
    radioLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      fontSize: '0.95rem',
      color: '#374151',
      cursor: 'pointer',
      padding: '0.875rem 1rem',
      borderRadius: '10px',
      background: 'white',
      border: `1.5px solid ${BORDER_COLOR}`,
      transition: 'all 0.2s ease',
    },

    checkboxGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '0.75rem',
      marginTop: '0.5rem',
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      fontSize: '0.95rem',
      color: '#374151',
      cursor: 'pointer',
      padding: '0.875rem 1rem',
      borderRadius: '10px',
      background: 'white',
      border: `1.5px solid ${BORDER_COLOR}`,
      transition: 'all 0.2s ease',
    },

    button: {
      width: '100%',
      minHeight: '56px',
      padding: '1rem 1.5rem',
      border: 'none',
      borderRadius: '12px',
      background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%)`,
      color: 'white',
      fontSize: '1.05rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(0, 158, 105, 0.25)',
      letterSpacing: '0.01em',
    },
    buttonDisabled: {
      background: '#d1d5db',
      color: '#9ca3af',
      cursor: 'not-allowed',
    },

    offlineIndicator: {
      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      color: '#92400e',
      padding: '1rem 1.25rem',
      borderRadius: '12px',
      marginBottom: '1.5rem',
      textAlign: 'center',
      fontSize: '0.9rem',
      fontWeight: '500',
      border: '1.5px solid #fbbf24',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
    },
    popupOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1001,
      padding: '1rem',
    },
    popupContent: {
      width: '100%',
      maxWidth: '420px',
      background: 'white',
      borderRadius: '16px',
      padding: '2.5rem 2rem',
      textAlign: 'center',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
    },
    loadingSpinner: {
      border: '3px solid rgba(255, 255, 255, 0.3)',
      borderTop: '3px solid white',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      animation: 'spin 1s linear infinite',
      marginRight: '0.75rem',
    },
  };

  const CustomCheckbox = ({ name, checked, onChange }) => (
    <div style={{ position: 'relative', width: '22px', height: '22px', borderRadius: '6px', backgroundColor: checked ? PRIMARY_COLOR : 'white', border: `2px solid ${checked ? DARK_COLOR : '#d1d5db'}`, transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
      <input type="checkbox" name={name} checked={checked} onChange={onChange} style={{ position: 'absolute', opacity: 0, cursor: 'pointer', width: '100%', height: '100%', margin: 0 }} />
      {checked && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>}
    </div>
  );

  const CustomRadio = ({ checked }) => (
    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${checked ? DARK_COLOR : '#d1d5db'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease', flexShrink: 0 }}>
      {checked && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%)` }} />}
    </div>
  );

  return (
    <>
      <div style={styles.overlay} onClick={onClose}>
        <div style={styles.container} onClick={e => e.stopPropagation()}>
          <div style={styles.header}>
            <div style={styles.headerContent}>
              <h2 style={styles.h2}>Client Enquiry Form</h2>
              <p style={styles.subtitle}>Help us understand your health goals</p>
            </div>
            <button style={styles.closeButton} onClick={onClose} onMouseOver={e => e.target.style.background = 'rgba(255,255,255,0.3)'} onMouseOut={e => e.target.style.background = 'rgba(255,255,255,0.2)'}>×</button>
          </div>

          <div style={styles.formContainer}>
            {!isOnline && (
              <div style={styles.offlineIndicator}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                You are offline. Form will be saved and submitted when online.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Section 1: Basic Information */}
              <div style={styles.sectionHeader}>
                <div style={styles.sectionNumber}>1</div>
                <h3 style={styles.sectionTitle}>Basic Information</h3>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Are you enquiring for</label>
                <div style={styles.radioGroup}>
                  {['Yourself', 'Someone else'].map(option => (
                    <label 
                      key={option} 
                      style={{
                        ...styles.radioLabel,
                        ...(formData.enquiringFor === option && {
                          borderColor: DARK_COLOR,
                          background: '#f0fdf4',
                        })
                      }}
                    >
                      <input 
                        type="radio" 
                        name="enquiringFor" 
                        value={option} 
                        onChange={handleChange} 
                        checked={formData.enquiringFor === option}
                        style={{ display: 'none' }}
                      /> 
                      <CustomRadio checked={formData.enquiringFor === option} />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              {formData.enquiringFor === 'Someone else' && (
                <div style={styles.formGroup}>
                  <label htmlFor="relation" style={styles.label}>Your relation to the patient</label>
                  <input 
                    type="text" 
                    name="relation" 
                    id="relation" 
                    style={styles.input} 
                    value={formData.relation} 
                    onChange={handleChange} 
                    placeholder="e.g., spouse, parent, child"
                  />
                </div>
              )}

              {/* Section 2: Personal Details */}
              <div style={{...styles.sectionHeader, marginTop: '2.5rem'}}>
                <div style={styles.sectionNumber}>2</div>
                <h3 style={styles.sectionTitle}>Personal Details</h3>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="fullName" style={styles.label}>Full Name *</label>
                <input 
                  type="text" 
                  name="fullName" 
                  id="fullName" 
                  style={{...styles.input, ...(formErrors.fullName && styles.inputError)}} 
                  value={formData.fullName} 
                  onChange={handleChange} 
                  placeholder="Enter your full name"
                />
                {formErrors.fullName && <span style={styles.errorText}>⚠ {formErrors.fullName}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={styles.formGroup}>
                  <label htmlFor="age" style={styles.label}>Age *</label>
                  <input 
                    type="number" 
                    name="age" 
                    id="age" 
                    style={{...styles.input, ...(formErrors.age && styles.inputError)}} 
                    value={formData.age} 
                    onChange={handleChange} 
                    placeholder="e.g., 32"
                  />
                  {formErrors.age && <span style={styles.errorText}>⚠ {formErrors.age}</span>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Gender *</label>
                  <div style={styles.radioGroup}>
                    {['Female', 'Male', 'Other'].map(option => (
                      <label 
                        key={option} 
                        style={{
                          ...styles.radioLabel,
                          ...(formData.gender === option && {
                            borderColor: DARK_COLOR,
                            background: '#f0fdf4',
                          })
                        }}
                      >
                        <input 
                          type="radio" 
                          name="gender" 
                          value={option} 
                          onChange={handleChange} 
                          checked={formData.gender === option}
                          style={{ display: 'none' }}
                        /> 
                        <CustomRadio checked={formData.gender === option} />
                        {option}
                      </label>
                    ))}
                  </div>
                  {formErrors.gender && <span style={styles.errorText}>⚠ {formErrors.gender}</span>}
                </div>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="contactNumber" style={styles.label}>WhatsApp / Contact Number *</label>
                <span style={styles.subLabel}>We'll use this for communication and updates</span>
                <input 
                  type="tel" 
                  name="contactNumber" 
                  id="contactNumber" 
                  style={{...styles.input, ...(formErrors.contactNumber && styles.inputError)}} 
                  value={formData.contactNumber} 
                  onChange={handleChange} 
                  placeholder="e.g., +91 98765 43210"
                />
                {formErrors.contactNumber && <span style={styles.errorText}>⚠ {formErrors.contactNumber}</span>}
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="email" style={styles.label}>Email Address</label>
                <span style={styles.subLabel}>Optional - For detailed reports and updates</span>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  style={{...styles.input, ...(formErrors.email && styles.inputError)}} 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="e.g., name@example.com"
                />
                {formErrors.email && <span style={styles.errorText}>⚠ {formErrors.email}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={styles.formGroup}>
                  <label htmlFor="location" style={styles.label}>City / Location *</label>
                  <input 
                    type="text" 
                    name="location" 
                    id="location" 
                    style={{...styles.input, ...(formErrors.location && styles.inputError)}} 
                    value={formData.location} 
                    onChange={handleChange} 
                    placeholder="e.g., Mumbai, India"
                  />
                  {formErrors.location && <span style={styles.errorText}>⚠ {formErrors.location}</span>}
                </div>

                <div style={styles.formGroup}>
                  <label htmlFor="occupation" style={styles.label}>Occupation *</label>
                  <input 
                    type="text" 
                    name="occupation" 
                    id="occupation" 
                    style={{...styles.input, ...(formErrors.occupation && styles.inputError)}} 
                    value={formData.occupation} 
                    onChange={handleChange} 
                    placeholder="e.g., Software Engineer"
                  />
                  {formErrors.occupation && <span style={styles.errorText}>⚠ {formErrors.occupation}</span>}
                </div>
              </div>

              {/* Section 3: Health Goals */}
              <div style={{...styles.sectionHeader, marginTop: '2.5rem'}}>
                <div style={styles.sectionNumber}>3</div>
                <h3 style={styles.sectionTitle}>Health & Nutrition Goals</h3>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Primary Nutrition Concern / Goal</label>
                <span style={styles.subLabel}>Select all that apply</span>
                <div style={styles.checkboxGroup}>
                  {nutritionGoals.map(goal => (
                    <label 
                      key={goal.key} 
                      style={{
                        ...styles.checkboxLabel,
                        ...(formData.goals[goal.key] && {
                          borderColor: DARK_COLOR,
                          background: '#f0fdf4',
                        })
                      }}
                    >
                      <CustomCheckbox name={goal.key} checked={formData.goals[goal.key]} onChange={handleCheckboxChange} />
                      {goal.label}
                    </label>
                  ))}
                </div>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="otherGoal" style={styles.label}>Other Goal</label>
                <span style={styles.subLabel}>If your goal isn't listed above, describe it here</span>
                <input 
                  type="text" 
                  name="otherGoal" 
                  id="otherGoal" 
                  style={styles.input} 
                  value={formData.otherGoal} 
                  onChange={handleChange} 
                  placeholder="e.g., Improve energy levels"
                />
              </div>

              {/* Section 4: Body Measurements */}
              <div style={{...styles.sectionHeader, marginTop: '2.5rem'}}>
                <div style={styles.sectionNumber}>4</div>
                <h3 style={styles.sectionTitle}>Body Measurements</h3>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Height & Weight *</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <input 
                    type="number" 
                    name="height" 
                    id="height" 
                    style={{...styles.input, ...(formErrors.height && styles.inputError)}} 
                    value={formData.height} 
                    onChange={handleChange} 
                    placeholder="Height in cm, e.g., 170"
                  />
                  <input 
                    type="number" 
                    name="currentWeight" 
                    id="currentWeight" 
                    style={{...styles.input, ...(formErrors.currentWeight && styles.inputError)}} 
                    value={formData.currentWeight} 
                    onChange={handleChange} 
                    placeholder="Weight in kg, e.g., 65"
                  />
                </div>
                {formErrors.height && <span style={styles.errorText}>⚠ {formErrors.height}</span>}
                {formErrors.currentWeight && <span style={styles.errorText}>⚠ {formErrors.currentWeight}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Waist & Hip Circumference</label>
                <span style={styles.subLabel}>Optional - Helps in accurate health assessment</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <input 
                    type="number" 
                    name="waistCircumference" 
                    id="waistCircumference" 
                    style={styles.input} 
                    value={formData.waistCircumference} 
                    onChange={handleChange} 
                    placeholder="Waist in cm, e.g., 80"
                  />
                  <input 
                    type="number" 
                    name="hipCircumference" 
                    id="hipCircumference" 
                    style={styles.input} 
                    value={formData.hipCircumference} 
                    onChange={handleChange} 
                    placeholder="Hip in cm, e.g., 95"
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="medicalConditions" style={styles.label}>Medical Conditions & Medications</label>
                <span style={styles.subLabel}>Optional - Please list any existing health issues, allergies, or current medications</span>
                <textarea 
                  name="medicalConditions" 
                  id="medicalConditions" 
                  rows="4" 
                  style={styles.textarea} 
                  value={formData.medicalConditions} 
                  onChange={handleChange}
                  placeholder="e.g., Allergies: peanuts, shellfish; Medications: thyroid medication, blood pressure pills"
                ></textarea>
              </div>

              {/* Section 5: Consultation Details */}
              <div style={{...styles.sectionHeader, marginTop: '2.5rem'}}>
                <div style={styles.sectionNumber}>5</div>
                <h3 style={styles.sectionTitle}>Consultation Preferences</h3>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Preferred consultation mode *</label>
                <div style={styles.radioGroup}>
                  {[
                    { value: 'Online', label: 'Online (Video/Call)' },
                    { value: 'Zoom Meet', label: 'Zoom Meet' }
                  ].map(option => (
                    <label 
                      key={option.value} 
                      style={{
                        ...styles.radioLabel,
                        ...(formData.consultationMode === option.value && {
                          borderColor: DARK_COLOR,
                          background: '#f0fdf4',
                        })
                      }}
                    >
                      <input 
                        type="radio" 
                        name="consultationMode" 
                        value={option.value} 
                        onChange={handleChange} 
                        required 
                        checked={formData.consultationMode === option.value}
                        style={{ display: 'none' }}
                      /> 
                      <CustomRadio checked={formData.consultationMode === option.value} />
                      {option.label}
                    </label>
                  ))}
                </div>
                {formErrors.consultationMode && <span style={styles.errorText}>⚠ {formErrors.consultationMode}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>How did you hear about us? *</label>
                <div style={styles.radioGroup}>
                  {referralOptions.map(option => (
                    <label 
                      key={option} 
                      style={{
                        ...styles.radioLabel,
                        ...(formData.howDidYouHear === option && {
                          borderColor: DARK_COLOR,
                          background: '#f0fdf4',
                        })
                      }}
                    >
                      <input
                        type="radio"
                        name="howDidYouHear"
                        value={option}
                        checked={formData.howDidYouHear === option}
                        onChange={handleChange}
                        required
                        style={{ display: 'none' }}
                      />
                      <CustomRadio checked={formData.howDidYouHear === option} />
                      {option}
                    </label>
                  ))}
                </div>
                {formErrors.howDidYouHear && <span style={styles.errorText}>⚠ {formErrors.howDidYouHear}</span>}
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                style={isSubmitting ? styles.buttonDisabled : styles.button}
                onMouseOver={(e) => !isSubmitting && (e.target.style.transform = 'translateY(-2px)', e.target.style.boxShadow = '0 6px 20px rgba(0, 158, 105, 0.35)')}
                onMouseOut={(e) => !isSubmitting && (e.target.style.transform = 'translateY(0)', e.target.style.boxShadow = '0 4px 15px rgba(0, 158, 105, 0.25)')}
              >
                {isSubmitting ? (
                  <>
                    <div style={styles.loadingSpinner}></div>
                    {!isOnline ? 'Saving Locally...' : 'Processing...'}
                  </>
                ) : (
                  !isOnline ? 'Save Form (Offline)' : 'Submit Enquiry'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div style={styles.popupOverlay}>
          <div style={styles.popupContent}>
            <div style={{
              width: '72px',
              height: '72px',
              background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              boxShadow: '0 10px 30px rgba(0, 158, 105, 0.3)',
            }}>
              <svg style={{ width: '32px', height: '32px', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 style={{ 
              fontSize: '1.75rem', 
              fontWeight: '700', 
              color: '#1f2937', 
              marginBottom: '0.75rem',
              letterSpacing: '-0.02em'
            }}>
              {!isOnline ? 'Form Saved!' : 'Thank You!'}
            </h3>
            <p style={{ 
              color: '#6b7280', 
              marginBottom: '2rem', 
              fontSize: '1rem', 
              lineHeight: '1.6' 
            }}>
              {!isOnline 
                ? 'Your form has been saved locally and will be automatically submitted when you are back online.' 
                : 'Your enquiry has been submitted successfully! Our team will get back to you shortly.'
              }
            </p>
            <button
              onClick={closePopup}
              style={{
                width: '100%',
                minHeight: '52px',
                padding: '0.875rem 1.5rem',
                border: 'none',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${DARK_COLOR} 100%)`,
                color: 'white',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 158, 105, 0.25)',
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 158, 105, 0.35)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(0, 158, 105, 0.25)';
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Professional Styles */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          /* Smooth scrollbar */
          *::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }

          *::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
          }

          *::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
          }

          *::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }

          /* Input focus states */
          input:focus,
          textarea:focus,
          select:focus {
            border-color: ${DARK_COLOR} !important;
            box-shadow: 0 0 0 3px rgba(0, 158, 105, 0.1) !important;
            background: white !important;
          }

          /* Radio and checkbox hover states */
          input[type="radio"]:hover ~ *,
          input[type="checkbox"]:hover ~ * {
            border-color: ${PRIMARY_COLOR};
          }

          /* Button hover state */
          button:not(:disabled):hover {
            transform: translateY(-2px);
          }

          button:not(:disabled):active {
            transform: translateY(0);
          }

          /* Responsive grid adjustments */
          @media (max-width: 768px) {
            .checkbox-group {
              grid-template-columns: 1fr !important;
            }
            
            .radio-group {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 480px) {
            input, textarea {
              font-size: 16px !important;
            }
          }

          /* Smooth transitions */
          * {
            transition-property: background-color, border-color, color, fill, stroke, transform, box-shadow;
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
            transition-duration: 150ms;
          }

          /* Focus visible for accessibility */
          *:focus-visible {
            outline: 2px solid ${PRIMARY_COLOR};
            outline-offset: 2px;
          }

          /* Placeholder styling */
          ::placeholder {
            color: #9ca3af;
            opacity: 1;
          }
        `}
      </style>
    </>
  );
};



export default EnquiryForm;
