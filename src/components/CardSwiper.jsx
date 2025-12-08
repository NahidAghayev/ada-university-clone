import React, { useState } from "react";
import "../styles/CardSwiper.css";

export default function CardSwiper({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  function prevSlide() {
    setCurrentIndex(currentIndex === 0 ? currentIndex : currentIndex - 1);
  }

  function nextSlide() {
    setCurrentIndex(
      currentIndex === items.length - 1 ? currentIndex : currentIndex + 1
    );
  }

  if (!items || items.length === 0) return null;

  return (
    <div className="swiper-container">
      <div
        className="swiper-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item, idx) => (
          <div className="swiper-card" key={idx}>
            <img src={item.image} alt={item.title} className="swiper-image" />
            <div className="swiper-content">
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <h3>{item.title}</h3>
              </a>
              <p>{item.category}</p>
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className="swiper-btn prev" onClick={prevSlide}>
        <i class="fa-solid fa-angle-left"></i>
      </button>
      <button className="swiper-btn next" onClick={nextSlide}>
        <i class="fa-solid fa-angle-right"></i>
      </button>
    </div>
  );
}
