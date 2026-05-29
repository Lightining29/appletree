import React, { useState } from 'react';
import API_BASE_URL from '../config';
import { 
  Code, Bot, Cpu, Layout, HelpCircle, Check, ArrowRight, 
  Send, Sparkles, Server, CheckCircle2, AlertCircle
} from 'lucide-react';
import GlowEffect from '../components/GlowEffect';

const Services = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'SaaS Development',
    budget: '$5,000 - $10,000',
    details: ''
  });

  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const servicesList = [
    {
      icon: <Code size={36} />,
      title: "SaaS Platform Development",
      desc: "We build complete cloud-hosted web applications from the ground up: database schemas, secure multi-tenant user authentication, Stripe payment systems, and responsive admin analytics views.",
      features: ["Multi-Tenant architecture", "Stripe & Subscription gateways", "Data Visualization & Dashboards", "Robust API designs"]
    },
    {
      icon: <Bot size={36} />,
      title: "AI Integration & Workflows",
      desc: "Accelerate your workflows using intelligent large language models. We connect custom OpenAI or Anthropic agents directly to your software to triage support, write drafts, or analyze data.",
      features: ["Custom chatbot agents", "OpenAI & Anthropic APIs", "RAG & Vector database indexing", "Automated content generation"]
    },
    {
      icon: <Cpu size={36} />,
      title: "Workflow Automation & Integrations",
      desc: "Stop copying and pasting between legacy software. We build unified pipelines connecting Stripe, Salesforce, Slack, Notion, and your internal APIs, making sure data flows seamlessly.",
      features: ["Webhook management", "Custom Express middleware", "Scheduled batch jobs", "Error monitoring & recovery"]
    },
    {
      icon: <Layout size={36} />,
      title: "Premium Web & UI/UX Design",
      desc: "Stunning, design-forward landing pages and responsive corporate sites inspired by contemporary design philosophies (glassmorphism, radial glow, smooth slide animations, fast loads).",
      features: ["Figma prototypes", "Custom CSS design systems", "Speed optimization (Vite/React)", "Accessibility compliant"]
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    // Combine form details to fit backend contact schema
    const submission = {
      name: formData.name,
      email: formData.email,
      subject: `Quote Request: ${formData.service} (${formData.budget})`,
      message: `Project Details:\n${formData.details}\n\nBudget Range: ${formData.budget}\nPreferred Service: ${formData.service}`
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submission)
      });

      const data = await res.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your quote request was received. We will respond in 24 hours.'
        });
        setFormData({
          name: '',
          email: '',
          service: 'SaaS Development',
          budget: '$5,000 - $10,000',
          details: ''
        });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please try again.'
        });
      }
    } catch (err) {
      // Graceful local host offline warning
      setStatus({
        type: 'error',
        message: 'Could not connect to the Express server. Please make sure the backend is running!'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Toast Notification */}
      {status.type && (
        <div className={`toast ${status.type}`}>
          {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{status.message}</span>
        </div>
      )}

      {/* Page Header */}
      <section className="section" style={{ paddingBottom: '40px' }}>
        <GlowEffect top="-100px" right="10%" color="rgba(16, 185, 129, 0.08)" />
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="section-tag">Services</span>
            <h1 className="section-title" style={{ fontSize: '48px' }}>What We Deliver</h1>
            <p className="section-desc">
              We design, build, and scale digital products. From dynamic frontends to deep automation routines.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section" style={{ paddingTop: '0px' }}>
        <div className="container">
          <div className="services-detailed-grid">
            {servicesList.map((service, i) => (
              <div className="service-detail-row" key={i}>
                <div className="service-detail-info">
                  <h2 className="gradient-text">{service.title}</h2>
                  <p>{service.desc}</p>
                  <ul className="service-features-list">
                    {service.features.map((feat, idx) => (
                      <li className="service-feature-item" key={idx}>
                        <Check size={16} className="service-feature-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="service-detail-visual">
                  <div className="service-visual-glow" />
                  <div className="service-visual-icon">{service.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Request Form */}
      <section className="section" style={{ background: 'var(--bg-darker)', paddingBottom: '120px' }}>
        <GlowEffect bottom="-100px" left="20%" color="rgba(157, 91, 253, 0.12)" />
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-panel">
              <h2 className="contact-info-title">Let's discuss details.</h2>
              <p className="contact-info-desc">
                Fill out the project configurator, and our technical director will examine your request and schedule a discovery video call.
              </p>
              <div className="contact-methods" style={{ marginTop: '20px' }}>
                <div className="contact-method-item">
                  <div className="contact-method-icon"><Server size={18} /></div>
                  <div>
                    <div className="method-title">Project Discovery</div>
                    <div className="method-value">Typically takes 30 mins to align on architecture.</div>
                  </div>
                </div>
                <div className="contact-method-item">
                  <div className="contact-method-icon"><Sparkles size={18} /></div>
                  <div>
                    <div className="method-title">Fixed-Price Quotes</div>
                    <div className="method-value">We deliver modular milestones with predefined dates.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card glass">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      className="form-input" 
                      placeholder="e.g. John Miller" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      className="form-input" 
                      placeholder="e.g. john@startup.co" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="service">Core Requirement</label>
                    <select 
                      id="service" 
                      name="service" 
                      className="form-select"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option>SaaS Platform Development</option>
                      <option>AI Integration & Workflows</option>
                      <option>Workflow Automation & Integrations</option>
                      <option>Premium Web & UI/UX Design</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="budget">Estimated Budget</label>
                    <select 
                      id="budget" 
                      name="budget" 
                      className="form-select"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option>$3,000 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000 - $25,000</option>
                      <option>$25,000+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="details">Project Goals & Details</label>
                  <textarea 
                    id="details" 
                    name="details" 
                    className="form-textarea" 
                    placeholder="Tell us about the features you need, your timeline, and any tools you currently use..."
                    required
                    value={formData.details}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={loading}>
                  {loading ? 'Submitting...' : 'Send Quote Request'} <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
