import LazyLoopVideo from "./LazyLoopVideo";

export default function ProductSection({
  eyebrow,
  title,
  description,
  features,
  reverse = false,
  badge,
  videoSrc,
  posterSrc,
  preview,
}) {
  return (
    <section className="product-section">
      <div
        className={`product-section__copy reveal product-part-top ${
          reverse ? "product-part-top--reverse" : ""
        }`}
      >
        <div className="top-1st">
          <p className="section-kicker">{eyebrow}</p>

          {badge && <span className="feature-badge">{badge}</span>}

          <h2>{title}</h2>

          <p className="product-section__description">{description}</p>
        </div>

        <div className="product-section__visual reveal reveal--delay product-part-top-right">
          <div className="media-frame">
            {videoSrc ? (
              <LazyLoopVideo src={videoSrc} poster={posterSrc} title={`${title} product demonstration`} />
            ) : preview ? (
              <div style={{ padding: "clamp(1.25rem, 4vw, 2.5rem)", minHeight: "180px", border: "1px solid rgba(128,128,128,.25)", borderRadius: "14px" }}>
                <small>Illustrative example</small>
                <h3 style={{ margin: "0.75rem 0" }}>{preview.title}</h3>
                {preview.lines.map((line) => <p key={line} style={{ margin: "0.55rem 0" }}>{line}</p>)}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="feature-list">
        {features.map((feature) => (
          <div className="feature-list__item" key={feature.title}>
            <div className="feature-top">
              <feature.icon className="feature-list__icon-svg" />
              <strong>{feature.title}</strong>
            </div>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
