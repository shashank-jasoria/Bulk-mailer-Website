import HomeSvg from "./HomeSvg.jsx";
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
            Browser extension + email workspace
          </div>
          <h1>
            Personalized emails made <span>simple</span>
          </h1>
          <p className="hero__lead">
            Create beautiful text and HTML emails, organize your professional contacts,
            and send personalized messages individually through your connected email account.
          </p>
          <div className="hero__actions">
            <a
              className="button button--primary button--large"
              href="https://chromewebstore.google.com/detail/kdloajdebioefnmcbeeajnaladffgpem?authuser=0&hl=en"
            >
              Add to Chrome <span aria-hidden="true">→</span>
            </a>
            <a className="button button--ghost button--large" href="#product">
              See how it works
            </a>
          </div>
          <p className="hero__microcopy">
            Built for everyday professional correspondence, requested information,
            and meaningful follow-ups. Send only with recipient permission.
          </p>
        </div>
        <HomeSvg panelTheme={darkMode ? "dark" : "light"} />
        
      </div>
      <div className="container reveal">
        {/* Add the new tutorial link after recording the updated production workflow. */}

        <div className="benefit-strip">
          <article>
            <span className="benefit-strip__index">01</span>
            <strong>Organize contacts</strong>
            <p>Manually add and manage contacts using details they have provided for the intended correspondence.</p>
          </article>
          <article>
            <span className="benefit-strip__index">02</span>
            <strong>Personalize messages</strong>
            <p>Reuse text or HTML templates and personalize them for each recipient.</p>
          </article>
          <article>
            <span className="benefit-strip__index">03</span>
            <strong>Stay organized</strong>
            <p>Review your contacts, sent emails, and activity in one place.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
