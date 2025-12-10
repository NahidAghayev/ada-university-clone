import { useState } from "react";
import useFetch from "../hooks/useFetch";
import CardSwiper from "../components/Cards/CardSwiper";
import "../styles/Home.css";

export default function Home() {
  const { data: home, loading, error } = useFetch("http://localhost:3001/home");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  function prevSlide() {
    setCurrentIndex(currentIndex === 0 ? currentIndex : currentIndex - 1);
  }

  function nextSlide() {
    setCurrentIndex(
      currentIndex === home.swiperItems.length - 1
        ? currentIndex
        : currentIndex + 1
    );
  }

  return (
    <div className="home-container">
      {/* Video Section */}
      {home.video && (
        <video src={home.video.video} autoPlay loop muted playsInline />
      )}

      {/* Swiper Section */}
      <section className="swiper-container">
        {home.swiperItems.map((item, idx) => (
          <CardSwiper
            key={idx}
            item={item}
            className={idx === currentIndex ? "swiper-slide-active" : ""}
          />
        ))}
      </section>

      {/* Navigation Buttons */}
      <div className="swiper-navigation">
        <button className="swiper-btn prev" onClick={prevSlide}>
          <i className="fa-solid fa-angle-left"></i>
        </button>
        <button className="swiper-btn next" onClick={nextSlide}>
          <i className="fa-solid fa-angle-right"></i>
        </button>
      </div>

      {/* Tabs Section */}
      {home.tabs && (
        <section className="home-tabs">
          {/* Tab Navigation */}
          <div className="tab-navigation">
            {home.tabs.map((tab, idx) => (
              <button
                key={idx}
                className={`tab-nav-btn ${activeTab === idx ? "active" : ""}`}
                onClick={() => setActiveTab(idx)}
              >
                {tab.tabTitle}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="tab-content-wrapper">
            <div className="tab-content">
              <div className="tab-text">
                <h3>{home.tabs[activeTab].tabTitle}</h3>
                {home.tabs[activeTab].content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="tab-buttons">
                {home.tabs[activeTab].buttons.map((btn, bIdx) => (
                  <a
                    key={bIdx}
                    href={btn.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {btn.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Campuses Section */}
      {home.campuses && (
        <section className="home-campuses">
          {home.campuses.map((campus, cIdx) => (
            <div key={cIdx} className="campus-card">
              <a href={campus.link} target="_blank" rel="noopener noreferrer">
                <img src={campus.image} alt={campus.title} />
                <h3>{campus.title}</h3>
                {campus.description && <p>{campus.description}</p>}
              </a>
            </div>
          ))}
        </section>
      )}

      {/* Counters Section */}
      {home.counters && (
        <section className="home-counters">
          {home.counters.map((counter, idx) => (
            <div key={idx} className="counter">
              <h3>{counter.number}</h3>
              <p>{counter.label}</p>
            </div>
          ))}
        </section>
      )}

      {/* ADA4ALL Section */}
      {home.ada4all && (
        <section className="home-ada4all">
          {home.ada4all.map((item, idx) => (
            <img key={idx} src={item.image} alt={`ADA4ALL ${idx}`} />
          ))}
        </section>
      )}
    </div>
  );
}
