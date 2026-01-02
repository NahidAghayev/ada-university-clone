import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_it.jpg";
import "../../styles/GraduateSITE.css";

export default function GraduateSITE() {
  const { id } = useParams();

  const {
    data: sitePrograms,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSITEPrograms");

  // Loading state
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

  // Error state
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
          Error loading graduate program page
        </p>
      </div>
    );

  // Find program by id
  const program = sitePrograms?.SITEPrograms?.graduate?.find(
    (p) => p.id === id
  );

  // Program not found
  if (!program)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <p style={{ fontSize: "30px", color: "red" }}>Program not found</p>
      </div>
    );

  return (
    <div className="site-container">
      {/* PAGE HEADING */}
      <section className="site-page-heading">
        <div className="site-heading-image-wrapper">
          <img
            className="site-heading-image"
            src={image}
            alt={program.title || "Graduate Program"}
            loading="lazy"
          />
        </div>

        <div className="site-heading-content">
          <div className="site-heading-title">
            <h1>{program.title || "Graduate Program"}</h1>
          </div>

          {/* Breadcrumb */}
          <nav className="site-breadcrumb" aria-label="breadcrumb">
            <div className="site-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/schools/site">
                    School of IT and Engineering{" "}
                    <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <span className="site-current-link">{program.title}</span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* PROGRAM OVERVIEW */}
      <section className="site-description">
        <div className="site-description-container">
          <div className="site-description-headline">
            <h2 className="site-description-title">{program.title}</h2>
          </div>

          {program.overview?.paragraphs.map((para, idx) => (
            <p className="site-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* ELIGIBILITY SECTION */}
      <section className="site-description">
        <div className="site-description-container">
          <div className="site-description-headline">
            <h2 className="site-description-title">Eligibility Criteria</h2>
          </div>
          <ul>
            {program.eligibility?.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="site-stats-section">
        <div className="site-stats-container">
          <div className="site-stats-list">
            {program.stats?.map((stat, idx) => (
              <div key={idx} className="site-stats-item">
                <div className="site-stats-head">
                  <div className="site-stats-count">{stat.value}</div>
                </div>
                <div className="site-stats-bottom">
                  <span>{stat.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
