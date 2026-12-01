import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/Services";
import { heroImages } from "../data/heroimages";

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
    return () => clearInterval(timer);
  }, [paused, current]);

  const nextSlide = () => setCurrent((c) => (c + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));

  const slide = slides[current];

  // Split the title so the LAST word can be highlighted in Clear Sky.
  // To highlight a different word, change which part goes inside <span>.
  const words = slide.title.split(" ");
  const lastWord = words.pop();
  const firstWords = words.join(" ");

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
        <div className="hero-text" key={current}>
          <p className="hero-eyebrow">What we do</p>
          <h1>
            {firstWords} <span>{lastWord}</span>
          </h1>
          <p className="hero-description">{slide.description}</p>
        </div>

        <Link className="btn" to="/contact">
          Request a Quote
        </Link>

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

      <button
        className="hero-arrow left"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#10094;
      </button>
      <button
        className="hero-arrow right"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;
      </button>
    </section>
  );
}