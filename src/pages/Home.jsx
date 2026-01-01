import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import useFetch from "../hooks/useFetch";
import CardSwiper from "../components/Cards/CardSwiper";
import AlumniVideo from "../components/AlumniVideo";
import "../styles/Home.css";
import counterImage from "../assets/images/home-call-action-bg.jpg";

export default function Home() {
  const { data: home, loading, error } = useFetch("http://localhost:3001/home");
  const [activeTab, setActiveTab] = useState(0);
  const [currentAda4allIndex, setCurrentAda4allIndex] = useState(0);

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <p style={{ fontSize: "30px" }}>Loading...</p>
      </div>
    );
  if (error)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <p style={{ fontSize: "30px", color: "red" }}>
          Error Load the Home Page
        </p>
      </div>
    );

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
        <Swiper
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: false,
          }}
          spaceBetween={60}
          navigation={{
            nextEl: ".swiper-btn-next",
            prevEl: ".swiper-btn-prev",
          }}
          modules={[EffectCoverflow, Navigation]}
          className="mySwiper"
        >
          {home.swiperItems.map((item, idx) => (
            <SwiperSlide key={idx}>
              <CardSwiper item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <div className="swiper-navigation">
          <button className="swiper-btn-prev">
            <i className="fa-solid fa-angle-left"></i>
          </button>
          <button className="swiper-btn-next">
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </section>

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
            <div className="headline">
              <h2 className="title">{home.alumni.title}</h2>
              <a href={home.alumni.learnMore} className="btn btn-primary">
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
