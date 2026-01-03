import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_it.jpg";
import "../../styles/UndergraduateSITE.css";

export default function UndergraduateSITE() {
  const { id } = useParams();

  const {
    data: sitePrograms,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSITEPrograms");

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
          Error Load the School of IT and Engineering Page
        </p>
      </div>
    );

  const program = sitePrograms?.SITEPrograms?.undergraduate?.find(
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
    <div className="site-container">
      {/* PAGE HEADING */}
      <section className="site-page-heading">
        <div className="site-heading-image-wrapper">
          <img
            className="site-heading-image"
            src={image}
            alt={program.title}
            loading="lazy"
          />
        </div>

        <div className="site-heading-content">
          <div className="site-heading-title">
            <h1>{program.title || "Electronics Engineering"}</h1>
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
                  <span className="site-current-link">
                    {program.title || "Electrical and Electronics Engineering"}
                  </span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* PROGRAM DESCRIPTION */}
      <section className="site-description">
        <div className="site-description-container">
          <div className="site-description-headline">
            <h2 className="site-description-title">
              {program.title || "Electrical and Electronics Engineering"}
            </h2>
          </div>

          {program.overview?.paragraphs.map((para, idx) => (
            <p className="site-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* CURRICULUM SECTION */}
      <section className="site-curriculum">
        <div className="site-curriculum-container">
          <div className="site-curriculum-headline">
            <h2 className="site-curriculum-title">
              What you study at {program.title}
            </h2>
          </div>

          <div className="site-curriculum-accordion">
            {program.curriculum.map((block, idx) => (
              <details key={idx} className="site-accordion-item">
                <summary className="site-accordion-title">
                  {block.category}
                </summary>

                <div className="site-accordion-content">
                  <div className="site-table-wrapper">
                    <table className="site-table">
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
