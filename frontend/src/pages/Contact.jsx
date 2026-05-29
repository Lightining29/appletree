import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if logged in
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      setIsLoggedIn(true);
      const parsedUser = JSON.parse(storedUser);
      setFormData(prev => ({
        ...prev,
        name: parsedUser.name || '',
        email: parsedUser.email || ''
      }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      setStatus({
        type: 'error',
        message: 'You must be logged in to send a client inquiry. Redirecting to login...'
      });
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you for reaching out! We will get back to you within 24 hours.'
        });
        const storedUser = localStorage.getItem('user');
        const parsedUser = storedUser ? JSON.parse(storedUser) : {};
        setFormData({
          name: parsedUser.name || '',
          email: parsedUser.email || '',
          subject: '',
          message: ''
        });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please try again.'
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please ensure the backend is running.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="contact-page animate-fade-in-up">
        <div className="contact-bg-glow"></div>
        <div className="container contact-container">
          <div className="contact-header">
            <h1 className="text-gradient">Get In Touch</h1>
            <p>Have an ambitious project in mind? Let's build it together.</p>
          </div>

          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info-panel glass">
              <h2>Contact Information</h2>
              <p className="info-sub">Fill out the form and our team will get back to you shortly.</p>
              
              <div className="info-items">
                <div className="info-item">
                  <Mail className="info-icon" />
                  <div>
                    <h4>Email Us</h4>
                    <p>hr@appletreeinfotech.in</p>
                  </div>
                </div>
                <div className="info-item">
                  <Phone className="info-icon" />
                  <div>
                    <h4>Call Us</h4>
                    <p>+91 7503962162</p>
                  </div>
                </div>
                <div className="info-item">
                  <MapPin className="info-icon" />
                  <div>
                    <h4>Visit Us</h4>
                    <p>C-60 R.K tower 3rd Floor Rdc ghaziabad</p>
                  </div>
                </div>
              </div>

              <div className="info-footer">
                <div className="tech-badge">MERN STACK</div>
                <div className="tech-badge">AI INTEGRATED</div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-panel glass">
              <h2>Send us a Message</h2>
              
              {status.type && (
                <div className={`form-status ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle2 className="status-icon" /> : <AlertCircle className="status-icon" />}
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email address"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="E.g., SaaS Platform Development"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project, timeline, and requirements..."
                  />
                </div>

                <button type="submit" className="btn-primary form-submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} style={{ marginLeft: '8px' }} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
