import { NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "../../styles/ItalyAzerbaijanUniversity.css";

export default function ItalyAzerbaijanUniversity() {
  const {
    data: IAU,
    loading,
    error,
  } = useFetch("http://localhost:3001/aboutItalyAzerbaijanUniversity");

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
          Error Load the About IAU Page
        </p>
      </div>
    );

  return (
    <div className="aboutiau-container">
      <section className="aboutiau-page-heading">
        <img
          className="aboutiau-bg-image"
          src={IAU.heroImage.image}
          alt="Italy-Azerbaijan University"
        />

        <div className="aboutiau-heading-content">
          <div className="aboutiau-title-container">
            <h1 className="aboutiau-title">Italy-Azerbaijan University</h1>
          </div>

          <nav className="aboutiau-breadcrumb" aria-label="breadcrumb">
            <div className="aboutiau-breadcrumb-container">
              <ul className="aboutiau-breadcrumb-list">
                <li className="aboutiau-breadcrumb-item">
                  <NavLink to="/" className="aboutiau-breadcrumb-link">
                    Home
                    <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>

                <li className="aboutiau-breadcrumb-item">
                  <span className="aboutiau-breadcrumb-current">
                    About <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </li>

                <li className="aboutiau-breadcrumb-item">
                  <NavLink
                    to="/about/italy-azerbaijan-university"
                    className="aboutiau-breadcrumb-link"
                    aria-current="page"
                  >
                    Italy-Azerbaijan University
                  </NavLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* About US */}
      <section className="iau-aboutus-section">
        <div className="iau-aboutus-container">
          <div className="iau-aboutus-headline">
            <h2 className="iau-aboutus-title">About Us</h2>
          </div>
          {IAU.aboutUs?.map((paragraph, idx) => (
            <p className="iau-aboutus-paragraph" key={idx}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Campuse & Schools */}
      <section className="iau-campus-section">
        <div className="iau-campus-container">
          <div className="iau-campus-row">
            {IAU.campusSchools?.map((school, idx) => (
              <div className="iau-campus-col" key={idx}>
                <div className="iau-campus-panel">
                  <h3 className="iau-campus-title">{school.title}</h3>
                  <div className="iau-campus-description">
                    <p>{school.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LISTS */}
      <section className="iau-checkinglist-section">
        <div className="iau-checkinglist-container">
          <div className="iau-checkinglist-panel">
            <div className="iau-checkinglist-row">
              {IAU.lists?.map((list, idx) => (
                <div className="iau-checkinglist-col" key={idx}>
                  <div className="iau-checkinglist-elements">
                    <h3 className="iau-checkinglist-title">{list.title}</h3>
                    <ul className="iau-checkinglist-items">
                      {list.items?.map((item, j) => (
                        <li className="iau-checkinglist-item" key={j}>
                          {item.iconClass && (
                            <i className={item.iconClass}>
                              <span className="iau-checkinglist-icon">
                                &nbsp;
                              </span>
                            </i>
                          )}
                          {item.link ? (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="iau-checkinglist-link"
                            >
                              {item.text}
                            </a>
                          ) : (
                            <span className="iau-checkinglist-text">
                              {item.text}
                            </span>
                          )}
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
    </div>
  );
}
