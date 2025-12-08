import useFetch from "../hooks/useFetch";
import CardSwiper from "../components/CardSwiper";

export default function Home() {
  const { data: home, loading, error } = useFetch("http://localhost:3001/home");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div>
      {/* Video Section */}
      {home.video && (
        <video src={home.video.video} autoPlay loop muted playsInline />
      )}

      {/* CardSwiper Section */}
      {home.swiperItems && <CardSwiper items={home.swiperItems} />}

      {/* Tabs Section */}
      {home.tabs && (
        <div className="home-tabs">
          {home.tabs.map((tab, idx) => (
            <div key={idx} className="home-tab">
              <h2>{tab.tabTitle}</h2>
              <p>{tab.content}</p>
              <div className="tab-buttons">
                {tab.buttons.map((btn, bIdx) => (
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
          ))}
        </div>
      )}

      {/* Campuses Section */}
      {home.campuses && (
        <div className="home-campuses">
          {home.campuses.map((campus, cIdx) => (
            <div key={cIdx} className="campus-card">
              <img src={campus.image} alt={campus.title} />
              <h3>{campus.title}</h3>
              {campus.description && <p>{campus.description}</p>}
              <a href={campus.link} target="_blank" rel="noopener noreferrer">
                Learn More
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Counters Section */}
      {home.counters && (
        <div className="home-counters">
          {home.counters.map((counter, idx) => (
            <div key={idx} className="counter">
              <h3>{counter.number}</h3>
              <p>{counter.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* ADA4ALL Section */}
      {home.ada4all && (
        <div className="home-ada4all">
          {home.ada4all.map((item, idx) => (
            <img key={idx} src={item.image} alt={`ADA4ALL ${idx}`} />
          ))}
        </div>
      )}
    </div>
  );
}
