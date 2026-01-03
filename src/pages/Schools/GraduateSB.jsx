import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_business.jpg";
import "../../styles/GraduateSB.css";
import NotFound from "../NotFound";

export default function GraduateSB() {
  const { id } = useParams();

  const {
    data: sbPrograms,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSBPrograms");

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
  const program = sbPrograms?.SBPrograms?.graduate?.find((p) => p.id === id);

  // Program not found
  if (!program) return <NotFound />;

  return (
    <div className="sb-container">
      {/* PAGE HEADING */}
      <section className="sb-page-heading">
        <div className="sb-heading-image-wrapper">
          <img
            className="sb-heading-image"
            src={image}
            alt={program.title || "Graduate Program"}
            loading="lazy"
          />
        </div>

        <div className="sb-heading-content">
          <div className="sb-heading-title">
            <h1>{program.title || "Graduate Program"}</h1>
          </div>

          {/* Breadcrumb */}
          <nav className="sb-breadcrumb" aria-label="breadcrumb">
            <div className="sb-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/schools/sb">
                    School of Business{" "}
                    <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <span className="sb-current-link">{program.title}</span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* PROGRAM OVERVIEW */}
      <section className="sb-description">
        <div className="sb-description-container">
          <div className="sb-description-headline">
            <h2 className="sb-description-title">{program.title}</h2>
          </div>

          {program.overview?.paragraphs.map((para, idx) => (
            <p className="sb-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* ELIGIBILITY SECTION */}
      <section className="sb-description">
        <div className="sb-description-container">
          <div className="sb-description-headline">
            <h2 className="sb-description-title">Eligibility Criteria</h2>
          </div>
          <ul>
            {program.eligibility?.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="sb-stats-section">
        <div className="sb-stats-container">
          <div className="sb-stats-list">
            {program.stats?.map((stat, idx) => (
              <div key={idx} className="sb-stats-item">
                <div className="sb-stats-head">
                  <div className="sb-stats-count">
                    {stat.value}
                    {stat.percent && <span>{stat.percent}</span>}
                  </div>
                </div>
                <div className="sb-stats-bottom">
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM SECTION */}
      <section className="sb-curriculum">
        <div className="sb-curriculum-container">
          <div className="sb-curriculum-headline">
            <h2 className="sb-curriculum-title">
              What you study at {program.title}
            </h2>
          </div>

          <div className="sb-curriculum-accordion">
            {program.curriculum.map((block, idx) => (
              <details key={idx} className="sb-accordion-item">
                <summary className="sb-accordion-title">
                  {block.category}
                </summary>

                <div className="sb-accordion-content">
                  <div className="sb-table-wrapper">
                    <table className="sb-table">
                      <thead>
                        <tr>
                          {block.table.headers.map((head, i) => (
                            <th key={i}>{head}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {block.table.headers.map((key, cIdx) => (
                              <td key={cIdx}>{row[key]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
