import useFetch from "../../hooks/useFetch";
import "../../styles/AdaUniversity.css";
import { NavLink } from "react-router-dom";

export default function AdaUniversity() {
  const {
    data: adaUniversity,
    loading,
    error,
  } = useFetch("http://localhost:3001/aboutAdaUniversity");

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
          Error Load the About ADA Page
        </p>
      </div>
    );
  return (
    <div className="aboutada-container">
      {/* Page Heading */}
      <section className="ada-page-heading">
        <div className="ada-heading-video-wrapper">
          <video
            className="ada-heading-video"
            src="/videos/about_index_header_video.mp4"
            autoPlay
            muted
            loop
            preload="auto"
          />
        </div>

        <div className="ada-heading-content">
          <div className="ada-heading-title">
            <h1>ADA University</h1>
          </div>

          <div className="ada-breadcrumb">
            <div className="ada-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home<i class="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <span>
                    About <i class="fa-solid fa-chevron-right"></i>
                  </span>
                </li>
                <li>
                  <NavLink to="/about/ada-university">ADA University</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="ourstory-section">
        <div className="ourstory-container">
          <div className="ourstory-headline">
            <h2 className="ourstory-title">Our Story</h2>
          </div>
          {adaUniversity.ourStory?.paragraphs?.map((p, idx) =>
            p.link ? (
              <p className="ourstory-paragraph" key={idx}>
                <NavLink
                  className="ourstory-link"
                  to="/about/italy-azerbaijan-university"
                >
                  {p.text}
                </NavLink>
              </p>
            ) : (
              <p className="ourstory-paragraph" key={idx}>
                {p.text}
              </p>
            )
          )}
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="missionvision-section">
        <div className="missionvision-container">
          <div className="missionvision-row">
            {adaUniversity.missionVision?.map((mv, idx) => (
              <div className="missionvision-col" key={idx}>
                <div className="missionvision-panel">
                  <h3 className="missionvision-title">{mv.title}</h3>
                  <div className="missionvision-description">
                    <p>{mv.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHECKING LISTS */}
      <section className="checkinglist-section">
        <div className="checkinglist-container">
          <div className="checkinglist-panel">
            <div className="checkinglist-row">
              {adaUniversity.checkingLists?.map((list, idx) => (
                <div className="checkinglist-col" key={idx}>
                  <div className="checkinglist-elements">
                    <h3 className="checkinglist-title">{list.title}</h3>
                    <ul className="checkinglist-items">
                      {list.items?.map((item, j) => (
                        <li className="checkinglist-item" key={j}>
                          <span className="checkinglist-text">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIVERSITY */}
      <section className="diversity-section">
        <div className="diversity-container">
          <div className="diversity-row">
            <div className="diversity-col">
              <div className="diversity-panel">
                <div className="diversity-description">
                  {adaUniversity.diversity?.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR BRAND */}
      <section className="ourbrand-section">
        <div className="ourbrand-container">
          <div className="ourbrand-headline">
            <h2 className="ourbrand-title">Our Brand</h2>
          </div>
          {adaUniversity.ourBrand?.paragraphs?.map((p, idx) => (
            <p key={idx} className="ourbrand-paragraph">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* BRAND ASSETS */}
      <section className="brandassets-section">
        <div className="brandassets-container">
          <div className="brandassets-row">
            {/* Section Heading */}
            <div className="brandassets-heading-col">
              <h4>Brand Assets</h4>
            </div>

            {/* Brand Assets */}
            {adaUniversity.brandAssets.slice(0, -1).map((asset, idx) => (
              <div key={idx} className="brandassets-item-col">
                <div className="brandassets-item">
                  <div className="brandassets-item-header">
                    <div className="brandassets-item-title">{asset.title}</div>
                    {asset.download && (
                      <a
                        className="brandassets-download-btn"
                        href={asset.download}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Download</span>
                        <span>
                          <i className="fa-solid fa-download"></i>
                        </span>
                      </a>
                    )}
                  </div>

                  {asset.image && (
                    <div className="brandassets-item-image">
                      <img src={asset.image} alt={asset.title} />
                    </div>
                  )}
                  {asset.description && (
                    <p className="brandassets-item-description">
                      {asset.description}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Brand Colors */}
            {adaUniversity.brandColors && (
              <div className="brandassets-colors-col">
                <div className="brandassets-item">
                  <div className="brandassets-item-header">
                    <div className="brandassets-item-title">Primary Colors</div>
                  </div>
                  <div className="brandassets-colors-list">
                    {adaUniversity.brandColors.map((color, idx) => (
                      <div key={idx} className="brandassets-color">
                        <div className="brandassets-color-name">
                          {color.name}
                        </div>
                        <input
                          className="brandassets-color-hex"
                          value={color.hex}
                          readOnly
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
