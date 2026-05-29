import React from 'react';
import './HeroSection.css';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="hero-section">
      {/* Background elements */}
      <div className="hero-grid-pattern"></div>
      <div className="hero-glow-blob blob-1"></div>
      <div className="hero-glow-blob blob-2"></div>
      
      <div className="container hero-container">
        <div className="hero-text-wrapper animate-fade-in-up">
          <div className="hero-badge animate-fade-in-up stagger-1">
            <Sparkles size={14} className="badge-icon" />
            <span>Leading MERN Stack & AI Engineers</span>
          </div>
          
          <h1 className="hero-title animate-fade-in-up stagger-2">
            Architecting the Future of <br/>
            <span className="text-gradient">Premium Digital Products</span>
          </h1>
          
          <p className="hero-subtitle animate-fade-in-up stagger-3">
            Appletree Infotech builds ultra-performant SaaS platforms, intelligent AI workflows, and highly engaging interfaces crafted to scale.
          </p>
          
          <div className="hero-cta animate-fade-in-up stagger-4">
            <a href="#services" className="btn-primary">
              <span>Explore Services</span>
              <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </a>
            <a href="/contact" className="btn-outline">Get in Touch</a>
          </div>
        </div>

        {/* Hero Interactive App Mockup representation */}
        <div className="hero-mockup-wrapper animate-fade-in-up stagger-4 float-animation">
          <div className="hero-mockup glass">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <span className="mockup-title">appletree-studio // main.js</span>
            </div>
            <div className="mockup-code-window">
              <pre>
                <code>
                  <span className="code-keyword">const</span> appletree = <span className="code-keyword">new</span> <span className="code-class">TechStudio</span>(&#123;<br/>
                  &nbsp;&nbsp;focus: <span className="code-string">"High Fidelity Code"</span>,<br/>
                  &nbsp;&nbsp;speed: <span className="code-string">"Fast MVP Delivery"</span>,<br/>
                  &nbsp;&nbsp;aesthetic: <span className="code-string">"Ultra Premium"</span><br/>
                  &#125;);<br/>
                  <br/>
                  <span className="code-keyword">await</span> appletree.<span className="code-method">scaleBusiness</span>(clientProject);
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
