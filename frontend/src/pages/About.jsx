import React from 'react';
import {
  Users, Award, Eye, Heart, Code2, Sparkles, Lightning, Activity,
  UserCheck, Terminal, Compass, Briefcase
} from 'lucide-react';
import GlowEffect from '../components/GlowEffect';

const About = () => {
  const values = [
    {
      icon: <Sparkles size={22} />,
      title: "Continuous Innovation",
      desc: "We don't settle for standard templates. We build custom algorithms, bespoke integrations, and innovative styles for every project."
    },
    {
      icon: <Lightning size={22} />,
      title: "Velocity & Agility",
      desc: "We prioritize launching fast, gathering user data, and iterating rather than getting caught in indefinite developmental loops."
    },
    {
      icon: <Award size={22} />,
      title: "Unhindered Quality",
      desc: "Clean codebases, optimized database queries, beautiful responsiveness, and robust security parameters are standard in all our apps."
    },
    {
      icon: <UserCheck size={22} />,
      title: "Radical Transparency",
      desc: "We share Slack channels, Jira updates, Figma boards, and codebase updates with client teams. No black-box development."
    }
  ];

  const team = [
    {
      name: "Umesh Chandra",
      role: "Founder & Technical Director",
      bio: "10+ years architecting enterprise applications, microservice backend clusters, and server systems.",
      icon: <Code2 size={48} />
    },
    {
      name: "Manish Kumar",
      role: "Lead UI/UX Architect",
      bio: "Figma enthusiast who specializes in conversion-oriented layout structures, glassmorphism design, and animations.",
      icon: <Compass size={48} />
    },
    {
      name: "Aslam",
      role: "AI Integration Lead",
      bio: "Spearheads building custom LLM fine-tunes, workflow automated agents, and semantic retrieval systems.",
      icon: <Terminal size={48} />
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="section" style={{ paddingBottom: '40px' }}>
        <GlowEffect top="-100px" left="20%" color="rgba(157, 91, 253, 0.12)" />
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="section-tag">About us</span>
            <h1 className="section-title" style={{ fontSize: '48px' }}>Who we are</h1>
            <p className="section-desc">
              Web builders who turn complex, abstract ideas into scalable, intuitive products that matter.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section" style={{ paddingTop: '0px' }}>
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-img glass">
              <div className="story-glow" />
              <Users className="story-illustration" />
            </div>
            <div className="about-story-content">
              <h2>Building the Future of Digital Workflows</h2>
              <p>
                Founded in 2022, AppleTree Infotech was established to fill a major gap in the tech market: agencies that understand modern software design AND deep automation. We don't just build websites; we build business workflows.
              </p>
              <p>
                Over the past 4+ years, we've collaborated with early-stage startups raising seed rounds, SMEs optimizing legacy spreadsheets into cloud software, and enterprises deploying intelligent AI bots.
              </p>
              <p>
                We operate with a fully distributed, elite technical crew capable of handling complex MERN stacks, cloud DevOps, AI modeling, and high-fidelity interface design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section" style={{ background: 'var(--bg-darker)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Culture</span>
            <h2 className="section-title">Core Operating Values</h2>
            <p className="section-desc">The principles that guide how we write code, design screens, and communicate with partners.</p>
          </div>

          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card glass" key={i}>
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Team Section */}
      <section className="section">
        <GlowEffect bottom="-50px" right="10%" color="rgba(16, 185, 129, 0.08)" />
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Builders</span>
            <h2 className="section-title">Meet the Core Team</h2>
            <p className="section-desc">The leadership designing, writing, and deploying AppleTree solutions globally.</p>
          </div>

          <div className="team-grid">
            {team.map((member, i) => (
              <div className="team-card glass" key={i}>
                <div className="team-avatar-wrapper">
                  {member.icon}
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p className="value-desc" style={{ textAlign: 'center', fontSize: '12px' }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
