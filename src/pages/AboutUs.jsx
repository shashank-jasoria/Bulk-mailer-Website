import React from "react";
import {
  ArrowRight,
  BarChart3,
  Clock3,
  Heart,
  Mail,
  MessageCircleMore,
  Rocket,
  Send,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";

import "../styles/AboutUs.css";

const values = [
  {
    icon: <Zap size={27} />,
    title: "Simplicity",
    description: "We build tools that are easy to use and save you time.",
    className: "value-purple",
  },
  {
    icon: <Users size={27} />,
    title: "User First",
    description: "Our users’ success is at the center of everything we do.",
    className: "value-blue",
  },
  {
    icon: <ShieldCheck size={27} />,
    title: "Privacy & Security",
    description: "We take data privacy seriously and give you control.",
    className: "value-green",
  },
  {
    icon: <BarChart3 size={27} />,
    title: "Continuous Improvement",
    description: "We listen, learn, and keep building based on your feedback.",
    className: "value-orange",
  },
];

function SectionTag({ children }) {
  return <span className="about-section-tag">{children}</span>;
}

function BrowserIllustration() {
  return (
    <div className="about-browser-wrapper">
      <div className="browser-glow" />

      <div className="about-browser">
        <div className="browser-topbar">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>

          <div className="browser-address" />
        </div>

        <div className="browser-content">
          <div className="linkedin-title">
            Contact<span>s</span>
          </div>

          <div className="linkedin-divider" />

          <div className="linkedin-profile">
            <div className="linkedin-avatar">
              <UserRound size={39} />
            </div>

            <div className="linkedin-lines">
              <span />
              <span />
              <span />
            </div>
          </div>

          <strong>Alex Johnson</strong>
          <small>Software Engineer</small>

          <div className="profile-lines">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="relay-contact-card">
        <div className="relay-card-logo">
          <span>P</span>
          <strong>Pacemailer</strong>
        </div>

        <label>
          Name
          <div className="relay-fake-input">Alex Johnson</div>
        </label>

        <label>
          Company
          <div className="relay-fake-input">Acme Inc.</div>
        </label>

        <label>
          Email
          <div className="relay-fake-input">alex@example.com</div>
        </label>

        <div className="relay-save-button">Save Contact</div>
      </div>

      <Send className="hero-plane hero-plane-top" size={35} />

      <Send className="hero-plane hero-plane-bottom" size={35} />

      <div className="browser-note">
        <p>
          Your
          <br />
          contacts
          <br />
          organized
        </p>
        <div class="arrow">
          <div class="curve"></div>
          <div class="point"></div>
        </div>
        
      </div>
    </div>
  );
}

export default function AboutUs() {
  return (
    <main className="about-page">
      <div className="about-page-decoration decoration-one" />
      <div className="about-page-decoration decoration-two" />

      
      <section className="about-hero about-container">
        <div className="about-hero-content">
          <SectionTag>ABOUT US</SectionTag>

          <h1>
            Making professional
            <br />
            email simpler
            <br />
            and more effective
          </h1>

          <p className="about-hero-description">
            Pacemailer was built to help professionals save time, organize
            their contacts, and create personalized emails for everyday correspondence.
          </p>

          <div className="about-benefits">
            <div className="benefit-item">
              <div className="benefit-icon">
                <Clock3 size={23} />
              </div>

              <div>
                <strong>Save hours</strong>
                <span>on manual work</span>
              </div>
            </div>

            <div className="benefit-divider" />

            <div className="benefit-item">
              <div className="benefit-icon">
                <Users size={23} />
              </div>

              <div>
                <strong>Organize</strong>
                <span>your contacts</span>
              </div>
            </div>

            <div className="benefit-divider" />

            <div className="benefit-item">
              <div className="benefit-icon">
                <TrendingUp size={23} />
              </div>

              <div>
                <strong>Build better</strong>
                <span>messages</span>
              </div>
            </div>
          </div>
        </div>

        <BrowserIllustration />
      </section>

      
      <section className="about-story about-container">
        <SectionTag>OUR STORY</SectionTag>

        <h2>Built by a developer, for professionals</h2>

        <p>
          Repeatedly typing the same email, formatting messages, and attaching
          documents can take valuable time. Pacemailer brings manual contact
          management, reusable text and HTML templates, and user-directed
          sending into one browser extension for everyday professional email.
        </p>
        
      </section>

      
      <section className="about-mission about-container">
        <div className="mission-image-wrapper">
          
          <img
            src="/about-img.png"
            alt="Professional working on email"
            className="mission-image"
          />

          <div className="mission-image-badge">
            <div className="mission-badge-icon">
              <Mail size={20} />
            </div>

            <span>
              Less manual work
              <br />
              More meaningful
              <br />
              conversations
            </span>
          </div>
        </div>

        <div className="mission-content">
          <SectionTag>OUR MISSION</SectionTag>

          <h2>
            To make professional
            <br />
            opportunities more accessible
          </h2>

          <p>
            We believe that the right conversation can open doors. Our mission
            is to give professionals, job seekers, and businesses the tools to
            organize their contacts and communicate clearly and responsibly.
          </p>
        </div>
      </section>

      
      <section className="about-values about-container">
        <div className="section-centered-heading">
          <SectionTag>OUR VALUES</SectionTag>
          <h2>What drives us</h2>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article
              className={`value-card ${value.className}`}
              key={value.title}
            >
              <div className="value-icon">{value.icon}</div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      
      <section className="about-impact about-container">
        <div className="impact-copy">
          <SectionTag>OUR IMPACT</SectionTag>

          <h2>
            Helping professionals
            <br />
            connect
          </h2>

          <p>
            Pacemailer is designed for individuals who want to organize their
            professional correspondence and spend less time on repetitive formatting.
          </p>
        </div>

        <div className="impact-separator" />

        <div className="impact-stats">
          <div className="impact-stat">
            <div className="impact-icon">
              <Rocket size={28} />
            </div>

            <strong>Actively Building</strong>
            <span>New features and improvements are coming soon</span>
          </div>

          <div className="impact-stat">
            <div className="impact-icon">
              <MessageCircleMore size={28} />
            </div>

            <strong>Your Feedback Matters</strong>
            <span>Helps us build a tool that solves real problems</span>
          </div>

          <div className="impact-stat">
            <div className="impact-icon">
              <Heart size={28} />
            </div>

            <strong>Join Early</strong>
            <span>
              Be among the first to use Pacemailer and get early updates
            </span>
          </div>
        </div>
      </section>

      
      <section className="about-cta">
        <div className="cta-decoration cta-decoration-left">
          <p>
            More tools
            <br />
            More opportunities
            <br />A brighter future
          </p>
          
        </div>

        <div className="about-cta-content">
          <SectionTag>OUR JOURNEY CONTINUES</SectionTag>

          <h2>Let’s make email simpler</h2>

          <p>
            We're just getting started. Our goal is to keep improving Pacemailer
            and empowering professionals like you to achieve more.
          </p>

          <a
            href="https://chromewebstore.google.com/detail/kdloajdebioefnmcbeeajnaladffgpem"
            target="_blank"
            rel="noopener noreferrer"
            className="about-cta-button"
          >
            Get Started for Free
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="cta-decoration cta-decoration-right">
          <p>
            Thank you
            <br />
            for being part
            <br />
            of our journey!
          </p>
          
        </div>
      </section>
    </main>
  );
}
