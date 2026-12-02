import { useEffect } from "react";

import Hero from "../components/Hero.jsx";
import ProductOptions from "../components/ProductOptions.jsx";
import Faq from "../components/Faq.jsx";

import { site } from "../data/site.js";

export default function Home() {
  
  useEffect(() => {
    const items = [...document.querySelectorAll(".reveal")];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    items.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-container">
      <Hero site={site} />

      <ProductOptions />

      <Faq />

      
    </div>
  );
}
