// import { Mail, Linkedin, Youtube } from "lucide-react";
import {
  Zap,
  Mail,
  Users,
  Target,
  ArrowRight,
  Send,
  UserRound,
  Sparkles,
} from "lucide-react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

export default function Footer({ site, darkMode }) {
  return (
    <>
      <footer className="site-footer">
        {/* <OutreachBanner /> */}
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <div className="site-footer__brand-top">
              <div className="site-footer__logo">
                <img src="./icon.svg" alt="PaceMailer" width={51} height={51} />
              </div>

              <div className="site-footer__brand-text">
                <h2>PaceMailer</h2>
                <p>Email Productivity Workspace</p>
              </div>
            </div>

            <p className="site-footer__description">
              Manage contacts, create personalized text and HTML templates, and
              send emails through your connected account.
            </p>

            <div className="site-footer__socials">
              <a
                href="#"
                aria-label="LinkedIn"
                className="site-footer__social"
              ></a>

              <a href="#" aria-label="X" className="site-footer__social">
                <span className="site-footer__x-logo">𝕏</span>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="site-footer__social"
              ></a>
            </div>
          </div>

          <div className="site-footer__links">
            <div className="site-footer__column">
              <h3>Resources</h3>

              <nav aria-label="Footer resources">
                <Link to="/contact">Contact</Link>

                <Link to="/about">About</Link>

                <Link to="/#faq">FAQ</Link>

                <Link
                  to="/blog"
                  className="site-header__brand"
                  aria-label="Pacemailer Blog"
                >
                  Blog
                </Link>
              </nav>
            </div>

            <div className="site-footer__column">
              <h3>Legal</h3>

              <nav aria-label="Footer legal">
                <a href="/privacy-policy">Privacy Policy</a>

                <a href="/terms">Terms of Service</a>
              </nav>
            </div>
          </div>

          <p className="site-footer__copyright">
            © 2026 PaceMailer. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

function OutreachBanner() {
  return (
    <section className="outreach-banner">
      <div className="outreach-banner__wave outreach-banner__wave--left" />
      <div className="outreach-banner__wave outreach-banner__wave--right" />

      <div className="outreach-banner__content">
        <div className="outreach-banner__main">
          <div className="outreach-banner__badge">
            <Zap size={15} />
            <span>
              Get started with <strong>Pacemailer</strong>
            </span>
          </div>

          <h2 className="outreach-banner__title">
            Ready to get <span>started</span>
          </h2>

          <p className="outreach-banner__subtitle">
            Spend less time formatting emails and more time on meaningful
            professional correspondence.
          </p>

          <div className="outreach-banner__cta">
            <a
              href="https://chromewebstore.google.com/detail/kdloajdebioefnmcbeeajnaladffgpem"
              target="_blank"
              rel="noopener noreferrer"
              className="outreach-banner__button"
            >
              Get Started
              <ArrowRight />
            </a>

            <span className="outreach-banner__note">
              No credit card required
            </span>
          </div>
        </div>
        <div
          className="outreach-banner__illustration footer-template-illustration"
          aria-hidden="true"
        >
          <div className="footer-template-card">
            <div className="footer-template-card__heading">
              <Mail size={19} /> Meeting follow-up
            </div>
            <div className="footer-template-card__recipient">
              To: alex@example.com
            </div>
            <div className="footer-template-card__body">
              <strong>Hi Alex,</strong>
              <p>Here is the information you requested.</p>
              <p>Best regards</p>
            </div>
            <div className="footer-template-card__action">
              <Send size={14} /> Send Email
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
