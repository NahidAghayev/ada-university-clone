import { useState } from "react";
import useFetch from "../hooks/useFetch";
import CardSwiper from "../components/Cards/CardSwiper";
import "../styles/Home.css";
import counterImage from "../assets/images/home-call-action-bg.jpg";

export default function Home() {
  const { data: home, loading, error } = useFetch("http://localhost:3001/home");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [currentAda4allIndex, setCurrentAda4allIndex] = useState(0);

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

  function AlumniVideo({ thumbnail, video }) {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
      <>
        {!isPlaying && (
          <div
            className="play-button"
            onClick={() => setIsPlaying(true)}
            style={{
              cursor: "pointer",
              position: "relative",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "80px",
                height: "80px",
                backgroundColor: "#ec4899",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translate(-50%, -50%) scale(1.1)";
                e.currentTarget.style.backgroundColor = "#db2777";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translate(-50%, -50%) scale(1)";
                e.currentTarget.style.backgroundColor = "#ec4899";
              }}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="white"
                style={{ marginLeft: "4px" }}
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                zIndex: 1,
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
              }}
            />
            <img
              src={thumbnail}
              alt="Alumni Video Thumbnail"
              id="youtube-cover-player"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                aspectRatio: "16/9",
              }}
            />
          </div>
        )}

        {isPlaying && (
          <iframe
            width="100%"
            src={video + "?autoplay=1&rel=0"}
            title="Alumni Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "8px",
              border: "none",
            }}
            id="youtube-player"
          />
        )}
      </>
    );
  }

  return (
    <div className="home-container">
      {/* Video Section */}
      {home.video && (
        <section className="home-video">
          <video src={home.video.video} autoPlay loop muted playsInline />
        </section>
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
          <div className="container">
            <div className="tab-container">
              {/* Tab Navigation */}
              <div className="tab-nav">
                {home.tabs.map((tab, idx) => (
                  <div
                    key={idx}
                    className={`tab-nav-item ${
                      activeTab === idx ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(idx)}
                  >
                    {tab.tabTitle}
                  </div>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="tab-contents">
                {home.tabs.map((tab, idx) => (
                  <div
                    key={idx}
                    className={`tab ${activeTab === idx ? "active show" : ""}`}
                  >
                    <div className="row">
                      {/* Text Column */}
                      <div className="col-left">
                        <h3>{tab.tabTitle}</h3>
                        {tab.content.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Buttons Column */}
                      <div className="col-right">
                        <div className="button-list">
                          {tab.buttons.map((btn, bIdx) => (
                            <a
                              key={bIdx}
                              href={btn.link}
                              className="button"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {btn.text}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Campuses Section */}
      {home.campuses && (
        <section className="campuses-section">
          {/* Header */}
          <div className="container">
            <div className="headline">
              <h2 className="title">Different Campuses-One University</h2>
            </div>
            <p>
              Explore our locations in Azerbaijan and beyond. Our campuses are
              united with features that encourage ADA lifestyle.
            </p>
          </div>

          {/* Grid */}
          <div className="container campuses-grid">
            <div className="row">
              {home.campuses.map((campus, i) => (
                <div key={i} className="col campus-card">
                  <a
                    href={campus.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="image">
                      <img src={campus.image} alt={campus.title} />
                    </div>
                    <div className="grid-title">{campus.title}</div>
                    {campus.description && (
                      <div className="grid-description">
                        {campus.description}
                      </div>
                    )}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Counters Section */}
      {home.counters && (
        <section className="counter-section">
          <div className="image-bg-box">
            <img src={counterImage} alt="" className="img-bg" />
            <div className="overlay"></div>
          </div>

          <div className="container">
            <div className="counter-row">
              {home.counters.map((counter, idx) => (
                <div key={idx} className="counter-grid">
                  <div className="count-head">
                    <div className="icon">
                      <img src={counter.icon} alt="" />
                    </div>
                    <div className="count">{counter.number}</div>
                  </div>

                  <div className="count-bottom">{counter.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Alumni Section */}
      {home.alumni && (
        <section className="alumni-section pb-5">
          <div className="container">
            {/* Headline */}
            <div
              className="headline"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "48px",
              }}
            >
              <h2
                className="title"
                style={{
                  fontSize: "clamp(32px, 5vw, 48px)",
                  fontWeight: "bold",
                  color: "#336178",
                  margin: 0,
                }}
              >
                {home.alumni.title}
              </h2>
              <a
                href={home.alumni.learnMore}
                className="btn btn-primary"
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#64748b",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "600",
                  transition: "background-color 0.2s ease",
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#475569";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#64748b";
                }}
              >
                Learn More
              </a>
            </div>

            {/* Large Single Item */}
            <div className="large-single-item">
              <div className="item-url">
                <div className="image">
                  <AlumniVideo
                    thumbnail={home.alumni.thumbnail}
                    video={home.alumni.video}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Alumni Text */}
      {home.alumniText && (
        <section className="alumni-text-section pt-0 pb-5 text-content">
          <div className="container">
            <div className="large-single-item">
              <h3 className="title">{home.alumniText.title}</h3>
              <div className="description">
                {home.alumniText.description.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ADA4ALL Section */}
      {home.ada4all && (
        <section className="home-ada4all">
          <div className="ada4all-header">
            <h2>#ADA4ALL</h2>
            <a
              href="https://www.ada.edu.az/en/experience/student-life"
              className="ada4all-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Experience Student Life
            </a>
          </div>
          <div className="ada4all-slider">
            {home.ada4all.map((item, idx) => (
              <img
                key={idx}
                src={item.image}
                alt={`ADA4ALL ${idx}`}
                style={{
                  display: idx === currentAda4allIndex ? "block" : "none",
                }}
              />
            ))}
          </div>
          <div className="ada4all-dots">
            {home.ada4all.map((_, idx) => (
              <button
                key={idx}
                className={`ada4all-dot ${
                  idx === currentAda4allIndex ? "active" : ""
                }`}
                onClick={() => setCurrentAda4allIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
