import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

const ContactSection = ({ onOpenEnquiryForm }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", phone: "", message: "" });
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(135deg, #f8fafb 0%, #ffffff 100%)",
        padding: "100px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
          opacity: "0.05",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-150px",
          left: "-150px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4299e1 0%, #3182ce 100%)",
          opacity: "0.04",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div
            style={{
              display: "inline-block",
              padding: "8px 20px",
              backgroundColor: "#e6f7ee",
              borderRadius: "50px",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: "600",
                color: "#38a169",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Contact Us
            </span>
          </div>
          <h2
            style={{
              fontSize: "42px",
              fontWeight: "700",
              color: "#1a202c",
              marginBottom: "16px",
              letterSpacing: "-0.5px",
              lineHeight: "1.2",
            }}
          >
            Let's Start Your Wellness Journey
          </h2>
          <p
            style={{
              color: "#718096",
              fontSize: "18px",
              lineHeight: "1.7",
              maxWidth: "650px",
              margin: "0 auto",
            }}
          >
            Our nutrition experts are ready to help. Get personalized guidance
            and support within 24 hours.
          </p>
        </div>

        {/* Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "50px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Contact Form */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              boxShadow:
                "0 4px 6px rgba(0, 0, 0, 0.02), 0 20px 50px rgba(0, 0, 0, 0.08)",
              padding: "50px",
              border: "1px solid rgba(226, 232, 240, 0.8)",
              position: "relative",
            }}
          >
            {submitted && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "rgba(255, 255, 255, 0.98)",
                  borderRadius: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                  animation: "fadeIn 0.3s ease",
                }}
              >
                <FaCheckCircle
                  style={{ fontSize: "64px", color: "#48bb78", marginBottom: "20px" }}
                />
                <h3 style={{ fontSize: "24px", fontWeight: "700", color: "#1a202c", margin: 0 }}>
                  Message Sent Successfully!
                </h3>
                <p style={{ color: "#718096", marginTop: "12px" }}>
                  We'll get back to you within 24 hours.
                </p>
              </div>
            )}

            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#1a202c",
                marginBottom: "8px",
              }}
            >
              Send us a Message
            </h3>
            <p
              style={{
                color: "#718096",
                fontSize: "15px",
                marginBottom: "32px",
              }}
            >
              Fill out the form below and we'll respond promptly
            </p>

            <div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginBottom: "24px",
                }}
                className="form-row"
              >
                {/* Name */}
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "10px",
                      color: "#2d3748",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      border: errors.name
                        ? "2px solid #fc8181"
                        : "2px solid #e2e8f0",
                      outline: "none",
                      fontSize: "15px",
                      transition: "all 0.3s ease",
                      backgroundColor: "#fafafa",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      if (!errors.name) e.target.style.borderColor = "#48bb78";
                      e.target.style.backgroundColor = "#ffffff";
                    }}
                    onBlur={(e) => {
                      if (!errors.name) e.target.style.borderColor = "#e2e8f0";
                      e.target.style.backgroundColor = "#fafafa";
                    }}
                  />
                  {errors.name && (
                    <span style={{ fontSize: "12px", color: "#fc8181", marginTop: "4px", display: "block" }}>
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "10px",
                      color: "#2d3748",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      border: "2px solid #e2e8f0",
                      outline: "none",
                      fontSize: "15px",
                      transition: "all 0.3s ease",
                      backgroundColor: "#fafafa",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#48bb78";
                      e.target.style.backgroundColor = "#ffffff";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#e2e8f0";
                      e.target.style.backgroundColor = "#fafafa";
                    }}
                  />
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#2d3748",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@example.com"
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: "12px",
                    border: errors.email
                      ? "2px solid #fc8181"
                      : "2px solid #e2e8f0",
                    outline: "none",
                    fontSize: "15px",
                    transition: "all 0.3s ease",
                    backgroundColor: "#fafafa",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    if (!errors.email) e.target.style.borderColor = "#48bb78";
                    e.target.style.backgroundColor = "#ffffff";
                  }}
                  onBlur={(e) => {
                    if (!errors.email) e.target.style.borderColor = "#e2e8f0";
                    e.target.style.backgroundColor = "#fafafa";
                  }}
                />
                {errors.email && (
                  <span style={{ fontSize: "12px", color: "#fc8181", marginTop: "4px", display: "block" }}>
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div style={{ marginBottom: "28px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#2d3748",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell us about your health goals and how we can help you achieve them..."
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: "12px",
                    border: errors.message
                      ? "2px solid #fc8181"
                      : "2px solid #e2e8f0",
                    outline: "none",
                    fontSize: "15px",
                    resize: "vertical",
                    transition: "all 0.3s ease",
                    backgroundColor: "#fafafa",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    if (!errors.message) e.target.style.borderColor = "#48bb78";
                    e.target.style.backgroundColor = "#ffffff";
                  }}
                  onBlur={(e) => {
                    if (!errors.message) e.target.style.borderColor = "#e2e8f0";
                    e.target.style.backgroundColor = "#fafafa";
                  }}
                ></textarea>
                {errors.message && (
                  <span style={{ fontSize: "12px", color: "#fc8181", marginTop: "4px", display: "block" }}>
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Button */}
              <button
                onClick={handleSubmit}
                style={{
                  background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
                  color: "#fff",
                  padding: "16px 32px",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  width: "100%",
                  fontSize: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.3px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 14px rgba(72, 187, 120, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 6px 20px rgba(72, 187, 120, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 14px rgba(72, 187, 120, 0.3)";
                }}
              >
                <FaPaperPlane /> Send Message
              </button>
            </div>
          </div>

          {/* Right: Contact Info & Map */}
          <div>
            {/* Contact Info Cards */}
            <div style={{ marginBottom: "30px" }}>
              {/* Phone Card */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  padding: "24px",
                  marginBottom: "16px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(4px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "16px",
                      flexShrink: 0,
                    }}
                  >
                    <FaPhoneAlt style={{ color: "#ffffff", fontSize: "18px" }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: "600",
                        color: "#2d3748",
                        margin: 0,
                        fontSize: "14px",
                        marginBottom: "4px",
                      }}
                    >
                      Call Us
                    </p>
                    <p style={{ color: "#1a202c", margin: 0, fontSize: "16px", fontWeight: "600" }}>
                      +91 90031 49989
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  padding: "24px",
                  marginBottom: "16px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(4px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #4299e1 0%, #3182ce 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "16px",
                      flexShrink: 0,
                    }}
                  >
                    <FaEnvelope style={{ color: "#ffffff", fontSize: "18px" }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: "600",
                        color: "#2d3748",
                        margin: 0,
                        fontSize: "14px",
                        marginBottom: "4px",
                      }}
                    >
                      Email Us
                    </p>
                    <p
                      style={{
                        color: "#1a202c",
                        margin: 0,
                        fontSize: "15px",
                        fontWeight: "600",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Karpagamdietitian@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(4px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "16px",
                      flexShrink: 0,
                    }}
                  >
                    <FaMapMarkerAlt style={{ color: "#ffffff", fontSize: "18px" }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: "600",
                        color: "#2d3748",
                        margin: 0,
                        fontSize: "14px",
                        marginBottom: "4px",
                      }}
                    >
                      Visit Us
                    </p>
                    <p
                      style={{
                        color: "#4a5568",
                        margin: 0,
                        lineHeight: "1.6",
                        fontSize: "15px",
                      }}
                    >
                      Plot no. 7, Door no. 6, Pakkirisamy Pillai Street,
                      <br />
                      Eswari Nagar, Medical College Road,
                      <br />
                      Thanjavur, Tamil Nadu 613004
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              }}
            >
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.238217834743!2d79.13631477454653!3d10.78653398931767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab89b36f3d3a1%3A0x6c7f7e9d7e9d7e9d!2sPlot%20no.%207%2C%20Door%20no.%206%2C%20Pakkirisamy%20Pillai%20Street%2C%20Eswari%20Nagar%2C%20Medical%20College%20Road%2C%20Thanjavur%2C%20Tamil%20Nadu%20613004!5e0!3m2!1sen!2sin!4v1675254861738!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: "0", display: "block" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @media (max-width: 968px) {
            .contact-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
            .form-row {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default ContactSection;
