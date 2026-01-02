import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_business.jpg";
import "../../styles/UndergraduateSB.css";

export default function UndergraduateSB() {
  const { id } = useParams();

  const {
    data: sbPrograms,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSBPrograms");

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
          Error Load the School of Business Page
        </p>
      </div>
    );

  const program = sbPrograms?.SBPrograms?.undergraduate?.find(
    (p) => p.id === id
  );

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
    <div className="sb-container">
      {/* PAGE HEADING */}
      <section className="sb-page-heading">
        <div className="sb-heading-image-wrapper">
          <img
            className="sb-heading-image"
            src={image}
            alt={program.title}
            loading="lazy"
          />
        </div>

        <div className="sb-heading-content">
          <div className="sb-heading-title">
            <h1>{program.title || "Business Administration"}</h1>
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

      {/* PROGRAM DESCRIPTION */}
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
