import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import team1 from "../assets/aslam.jpeg";
import team2 from "../assets/manish.jpeg";
import team3 from "../assets/umesh.jpeg";
import team4 from "../assets/anupriya.jpeg";
import team5 from "../assets/vishal.jpeg";
import { Cpu, Code2, Layers, Smartphone, ChevronDown, CheckCircle, Award, Sparkles, MoveRight, Users } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll progress for top indicator bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Spotlight card mouse tracker
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  };

  const services = [
    {
      icon: <Code2 size={30} />,
      title: 'Custom Software & SaaS',
      description: 'We construct premium, ultra-fast web interfaces and multi-tenant SaaS dashboards configured for seamless scalability and high performance.',
      features: ['Advanced React & Node Frameworks', 'Efficient Database Schema Map', 'Clean REST / GraphQL APIs']
    },
    {
      icon: <Cpu size={30} />,
      title: 'AI Integrations & Workflow Agent',
      description: 'Streamline your operations by injecting modern generative AI and LLM workflows to handle customer tickets, triages, and automations.',
      features: ['Autonomous Customer Agent Triage', 'Vector Embeddings & RAG Pipelines', 'OpenAI & Custom Model Connections']
    },
    {
      icon: <Layers size={30} />,
      title: 'High-Fidelity UI/UX Mapping',
      description: 'Engage your user base with elegant, responsive glassmorphic interfaces designed and engineered for max user retention.',
      features: ['Pixel-Perfect Figma Prototypes', 'Modern CSS Layouts & Transitions', 'Intuitive Navigation Frameworks']
    },
    {
      icon: <Smartphone size={30} />,
      title: 'Premium Mobile Scaling',
      description: 'Build native-grade hybrid mobile applications that load instantly and provide unified feature sets across iOS and Android.',
      features: ['Seamless Universal Codebase', 'Lightweight Sync & Cache Modules', 'Robust Local Push Notifications']
    }
  ];

  const team = [
    {
      initials: 'LV',
      name: 'Umesh  chandra',
      role: 'Founder & CEO',
      desc: 'Former tech lead at Netflix. Liam guides our studio core direction, scaling strategic partnerships and architecting core pipelines.',
      image: team3
    },
    
      {
      initials: 'ER',
      name: 'Anupriya',
      role: 'Co-Founder & CTO',
      desc: 'Ai engineer expert with 8 years of python scaling experience',
      image: team4
    },
   
   
    {
      initials: 'MC',
      name: 'Aslam Saifi',
      role: 'SAP ABAP developer',
      image: team1,
      desc: 'AI researcher specialized in LLM vector orchestration and customer agent workflow builds. Marcus leads our intelligence modules.'
    },
     {
      initials: 'ER',
      name: 'Vishal',
      role: 'Hr executive',
      desc: 'Systems engineering expert with 8 years of React/Node scaling experience. Elena oversees full-stack security and MERN deploys.',
      image: team5
    }, {
      initials: 'ER',
      name: 'Manish kumar',
      role: 'Full stack developer',
      desc: 'Systems engineering expert with 8 years of React/Node scaling experience. Elena oversees full-stack security and MERN deploys.',
      image: team2
    }
  ];

  const projects = [
    {
      title: 'TalesFM Dashboard',
      category: 'SaaS Platform / Media',
      gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.45) 0%, rgba(59, 130, 246, 0.45) 100%)',
      desc: 'High-performance audio-streaming management client.'
    },
    {
      title: 'VPN Secure Panel',
      category: 'Utility Suite / Security',
      gradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.45) 0%, rgba(139, 92, 246, 0.45) 100%)',
      desc: 'Optimized network diagnostic client interface.'
    },
    {
      title: 'Qyuro Analytics Engine',
      category: 'AI / Business Automation',
      gradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.45) 0%, rgba(16, 185, 129, 0.45) 100%)',
      desc: 'Workflow automation and agent monitor desk.'
    }
  ];

  const faqs = [
    {
      question: 'What sets AppleTree Infotech apart from generic agencies?',
      answer: 'We operate as full-cycle tech partners rather than transactional vendors. Our team brings top-tier, custom engineering (MERN stack, cloud architectures, AI triaging) and premium designer layouts under one umbrella. We ensure high-fidelity delivery with transparent velocity.'
    },
    {
      question: 'Do you work with early-stage startup MVP deadlines?',
      answer: 'Absolutely. We are optimized for startup-first speed. We help define, design, and deploy a robust, scalable MVP in 4 to 6 weeks, allowing you to validate and pitch without technical bottlenecks.'
    },
    {
      question: 'How do you structure backend connection and security?',
      answer: 'We deploy robust MERN infrastructures incorporating Mongoose database mappings, RESTful API controllers, secured environment profiles, and CORS parameters to establish highly secure communication channels between frontend visual panels and backend servers.'
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />
      <HeroSection />

      {/* Services Section */}
      <section id="services" className="services-section section-padding">
        {/* Ambient Glows */}
        <div className="section-glow-left"></div>
        <div className="container">
          <div className="section-header">
            <span className="tech-badge">
              <Sparkles size={12} style={{ marginRight: '6px' }} />
              TECHNICAL SPECIFICATIONS
            </span>
            <h2 className="text-gradient">Premium Engineering Services</h2>
            <p>We build production-ready digital architecture crafted for fast scaling and premium visuals.</p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card glass animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseMove={handleMouseMove}
              >
                <div>
                  <div className="service-icon-wrapper">
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <div className="service-features">
                  {service.features.map((feature, i) => (
                    <div key={i} className="service-feature">
                      <CheckCircle className="service-feature-icon" size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="about-content animate-fade-in-up">
              <span className="tech-badge">
                <Award size={12} style={{ marginRight: '6px' }} />
                STUDIO PHILOSOPHY
              </span>
              <h2>Bridging Vision With Digital Execution</h2>
              <p className="about-text">
                We operate as seasoned engineers who live for high-fidelity code and stunning graphics. We partner with startups and scaling companies to transition early product blueprints into enterprise-level deployments.
              </p>

              <div className="about-stats">
                <div className="stat-card glass">
                  <div className="stat-number text-gradient">50+</div>
                  <div className="stat-label">Deliveries</div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-number text-gradient">99%</div>
                  <div className="stat-label">Retention</div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-number text-gradient">10+</div>
                  <div className="stat-label">Tech Stacks</div>
                </div>
                <div className="stat-card glass">
                  <div className="stat-number text-gradient">24/7</div>
                  <div className="stat-label">Support</div>
                </div>
              </div>
            </div>

            {/* Graphical Mockup (Representing Tech Illustration / Mockup Image) */}
            <div className="mockup-container float-animation">
              <div className="mockup-glow-circle"></div>
              <div className="mockup-screen glass">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <div className="mockup-dot red"></div>
                    <div className="mockup-dot yellow"></div>
                    <div className="mockup-dot green"></div>
                  </div>
                  <div className="mockup-tabs">
                    <div className="mockup-tab"></div>
                    <div className="mockup-tab"></div>
                  </div>
                </div>
                <div className="mockup-body">
                  <div className="mockup-line short" style={{ background: 'var(--accent-color)', height: '10px' }}></div>
                  <div className="mockup-chart">
                    <div className="chart-bar" style={{ height: '40%' }}></div>
                    <div className="chart-bar" style={{ height: '75%' }}></div>
                    <div className="chart-bar" style={{ height: '55%' }}></div>
                    <div className="chart-bar" style={{ height: '90%' }}></div>
                  </div>
                  <div className="mockup-line long"></div>
                  <div className="mockup-line medium"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Team / Leadership subsection inside About Us */}
          <div className="team-container animate-fade-in-up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="tech-badge">
                <Users size={12} style={{ marginRight: '6px' }} />
                LEADERSHIP TEAM
              </span>
              <h3 className="text-gradient" style={{ fontSize: '2.2rem', marginTop: '0.75rem', fontWeight: '700' }}>
                Meet Our Architects
              </h3>
            </div>

            <div className="team-grid">
              {team.map((member, i) => (
                <div key={i} className="team-card glass animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="team-avatar-wrapper">
                    <div className="team-avatar">
                      <img src={member.image} alt={member.name} className="team-image" />
                    </div>
                  </div>
                  <h3>{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p className="team-desc">{member.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="section-padding">
        <div className="container">
          <div className="section-header">
            <span className="tech-badge">CURATED PORTFOLIO</span>
            <h2 className="text-gradient">Featured Work In Production</h2>
            <p>Explore some of the high-fidelity platforms we designed and scaled from scratch.</p>
          </div>

          <div className="services-grid">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card glass animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
                onMouseMove={handleMouseMove}
              >
                <div className="project-overlay" style={{ background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.95) 100%), ${project.gradient}`, opacity: 0.25, position: 'absolute', inset: 0, zIndex: 1 }}></div>
                <div className="project-content">
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--accent-hover)', fontWeight: '700', letterSpacing: '1px', display: 'block', marginBottom: '0.5rem' }}>
                    {project.category}
                  </span>
                  <h3>{project.title}</h3>
                  <p style={{ marginBottom: '1.5rem' }}>{project.desc}</p>
                  <div className="explore-project-link">
                    <span>Explore Project</span>
                    <MoveRight size={16} className="arrow-icon" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', position: 'relative' }}>
        <div className="section-glow-right"></div>
        <div className="container">
          <div className="section-header">
            <span className="tech-badge">COMMON INQUIRIES</span>
            <h2 className="text-gradient">Frequently Answered Questions</h2>
            <p>Got questions about our tech workflows or delivery cycles? We have answers.</p>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item glass ${activeFaq === index ? 'active' : ''}`} onClick={() => toggleFaq(index)}>
                <button className="faq-question-btn">
                  <span>{faq.question}</span>
                  <ChevronDown className="faq-icon" size={20} />
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-content">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
