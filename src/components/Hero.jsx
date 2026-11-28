import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/Services";
import { heroImages } from "../data/heroimages";

// Pair the first 3 services with the 3 images
const slides = services.slice(0, 3).map((s, i) => ({
  id: s.id,
  title: s.title,
  description: s.description,
  image: heroImages[i],
}));

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer); // cleanup: stop the old timer
  }, [paused, current]);

  const slide = slides[current];

  return (
    <section
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`hero-bg ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${s.image})` }}
        />
      ))}
      <div className="hero-overlay" />

      <div className="hero-content">
        {/* This part changes every slide */}
        <div className="hero-text" key={current}>
          <p className="hero-eyebrow">What we do</p>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
        </div>

        {/* This part never changes */}
        <Link className="btn" to="/contact">Request a Quote</Link>

        <div className="hero-dots">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className={i === current ? "dot active" : "dot"}
              onClick={() => setCurrent(i)}
              aria-label={`Show slide ${i + 1}: ${s.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}