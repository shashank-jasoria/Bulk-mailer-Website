import HomeSvg from "./HomeSvg.jsx";
import MediaPlaceholder from "./MediaPlaceholder.jsx";
import { useOutletContext } from "react-router-dom";

export default function Hero({ site }) {
  const { darkMode } = useOutletContext();

  return (
    <section className="hero section" id="top">
      <div className="hero-glow hero-glow--one" />
      <div className="hero-glow hero-glow--two" />
      <div className="container hero__inner">
        <div className="hero__copy reveal">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            Browser extension + outreach workspace
          </div>
          <h1>
            Cold Email Outreach Made Easier with <span>PaceMailer</span>
          </h1>
          <p className="hero__lead">
            PaceMailer is a Chrome extension that helps job seekers, recruiters
            and sales professionals save emails, manage contacts and send
            personalized cold emails using reusable templates.
          </p>
          <div className="hero__actions">
            <a
              className="button button--primary button--large"
              href="https://chromewebstore.google.com/detail/pacemailer-cold-email-job/kdloajdebioefnmcbeeajnaladffgpem?authuser=0&hl=en"
            >
              Add to Chrome <span aria-hidden="true">→</span>
            </a>
            <a className="button button--ghost button--large" href="#product">
              See how it works
            </a>
          </div>
          <p className="hero__microcopy">
            Built for sales, recruiting, business development, lead generation,
            and networking.
          </p>
        </div>
        <HomeSvg panelTheme={darkMode ? "dark" : "light"} />
        {/* <div className="hero__visual reveal reveal--delay">
          <div className="browser-shell">
            <div className="browser-shell__top">
              <span />
              <span />
              <span />
              <div className="browser-shell__address" />
            </div>
            <MediaPlaceholder className="hero-media-slot" aspect="hero" />
          </div>
          <div className="floating-card floating-card--left">
            <span className="floating-card__icon">✓</span>
            <span>
              <strong>Contact saved</strong>
              <small>Ready for outreach</small>
            </span>
          </div>
          <div className="floating-card floating-card--right">
            <span className="floating-card__icon floating-card__icon--accent">
              @
            </span>
            <span>
              <strong>Email verified</strong>
              <small>Before you hit send</small>
            </span>
          </div>
        </div> */}
      </div>
      <div className="container reveal">
        <div class="tutorial-container">
          <a
            href="https://www.youtube.com/watch?v=P09A32zI-Fk"
            target="_blank"
            rel="noopener noreferrer"
            class="watch-tutorial tutorial-button-box"
          >
            <span>Watch Tutorial</span>

            <svg class="youtube-icon" viewBox="0 0 24 18" aria-hidden="true">
              <rect x="1" y="2" width="22" height="14" rx="4" fill="#FF0000" />
              <path d="M10 6 L16 9 L10 12 Z" fill="#FFFFFF" />
            </svg>
          </a>
        </div>

        <div className=" benefit-strip ">
          <article>
            <span className="benefit-strip__index">01</span>
            <strong>Capture faster</strong>
            <p>Save the prospect while the context is still in front of you.</p>
          </article>
          <article>
            <span className="benefit-strip__index">02</span>
            <strong>Send smarter</strong>
            <p>Verify addresses and reuse personalized templates.</p>
          </article>
          <article>
            <span className="benefit-strip__index">03</span>
            <strong>Stay organized</strong>
            <p>Manage contacts, activity, and outreach from one account.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
