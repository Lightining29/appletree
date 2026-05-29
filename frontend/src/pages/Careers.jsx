import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Briefcase, MapPin, Clock, ArrowRight, X, CheckCircle2, AlertCircle } from 'lucide-react';
import './Careers.css';

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    portfolioUrl: '',
    resumeText: '',
    coverLetter: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check login state
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setIsLoggedIn(true);
      const parsedUser = JSON.parse(storedUser);
      // Auto-prefill name and email from logged-in account
      setFormData(prev => ({
        ...prev,
        name: parsedUser.name || '',
        email: parsedUser.email || ''
      }));
    }
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs`);
      const data = await response.json();
      if (data.success) {
        setJobs(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching job listings:', err);
    }
  };

  const handleOpenForm = (job) => {
    if (!isLoggedIn) {
      setStatus({ type: 'error', message: 'You must be logged in to apply for job postings.' });
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }
    setSelectedJob(job);
    setStatus({ type: null, message: '' });
  };

  const handleCloseForm = () => {
    setSelectedJob(null);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setFormData({
        name: parsedUser.name || '',
        email: parsedUser.email || '',
        portfolioUrl: '',
        resumeText: '',
        coverLetter: ''
      });
    } else {
      setFormData({ name: '', email: '', portfolioUrl: '', resumeText: '', coverLetter: '' });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    const token = localStorage.getItem('token');
    const submissionData = {
      ...formData,
      role: selectedJob.title
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/careers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(submissionData)
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: `Application submitted successfully for ${selectedJob.title}! We will contact you soon.`
        });
        // Clear inputs except prefilled auth info
        const storedUser = localStorage.getItem('user');
        const parsedUser = storedUser ? JSON.parse(storedUser) : {};
        setFormData({
          name: parsedUser.name || '',
          email: parsedUser.email || '',
          portfolioUrl: '',
          resumeText: '',
          coverLetter: ''
        });
        // Close modal
        setTimeout(() => {
          handleCloseForm();
        }, 2000);
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Check that all required fields are filled.'
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Could not connect to the backend server. Please verify it is online.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="careers-page animate-fade-in-up">
        <div className="careers-bg-glow"></div>
        <div className="container careers-container">
          <div className="careers-header">
            <h1 className="text-gradient">Join AppleTree Infotech</h1>
            <p>We are a remote-first tech studio building the future of software development.</p>
            
            {status.type === 'error' && !selectedJob && (
              <div className="form-status error" style={{ maxWidth: '600px', margin: '2rem auto 0' }}>
                <AlertCircle className="status-icon" />
                <span>{status.message}</span>
              </div>
            )}
          </div>

          <div className="jobs-list">
            {jobs.length === 0 ? (
              <div className="job-card glass" style={{ textAlign: 'center', padding: '3rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>No Open Positions</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Check back later or check in-memory status.</p>
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="job-card glass">
                  <div className="job-meta">
                    <span className="job-badge"><Briefcase size={14} style={{ marginRight: '6px' }} />{job.department}</span>
                    <span className="job-badge"><MapPin size={14} style={{ marginRight: '6px' }} />{job.location}</span>
                    <span className="job-badge"><Clock size={14} style={{ marginRight: '6px' }} />{job.type}</span>
                  </div>
                  <h3>{job.title}</h3>
                  <p>{job.description}</p>
                  <button className="btn-outline apply-btn" onClick={() => handleOpenForm(job)}>
                    <span>Apply Now</span>
                    <ArrowRight size={16} style={{ marginLeft: '6px' }} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Application Modal */}
        {selectedJob && (
          <div className="modal-overlay">
            <div className="modal-content glass animate-fade-in-up">
              <button className="close-modal-btn" onClick={handleCloseForm}>
                <X size={24} />
              </button>
              
              <h2>Apply for {selectedJob.title}</h2>
              <p className="modal-sub">We would love to know more about your skills and projects.</p>

              {status.type && (
                <div className={`form-status ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle2 className="status-icon" /> : <AlertCircle className="status-icon" />}
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="E.g., Jane Doe"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="jane.doe@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="portfolioUrl">Portfolio / GitHub Link</label>
                  <input
                    type="url"
                    id="portfolioUrl"
                    name="portfolioUrl"
                    className="form-input"
                    value={formData.portfolioUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="resumeText">Resume Information (Text)</label>
                  <textarea
                    id="resumeText"
                    name="resumeText"
                    className="form-textarea"
                    value={formData.resumeText}
                    onChange={handleChange}
                    required
                    placeholder="Paste your resume details, past work experiences, and tech stack summaries..."
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="coverLetter">Cover Letter</label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    className="form-textarea"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    placeholder="Why do you want to join AppleTree Infotech? Tell us what inspires you..."
                  />
                </div>

                <button type="submit" className="btn-primary modal-submit-btn" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Careers;
