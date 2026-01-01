import React from "react";
import { NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/graduate_01.jpg";
import "../../styles/Graduate.css";

export default function Graduate() {
  const {
    data: graduate,
    loading,
    error,
  } = useFetch("http://localhost:3001/graduate");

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
          Error Load the Graduate Page
        </p>
      </div>
    );

  return (
    <div className="graduate-page-container">
      {/* Page Heading */}
      <section className="graduate-page-heading">
        <img src={image} alt="Graduate heading" />
        <div className="graduate-heading-content">
          <div className="graduate-heading-title">
            <h1>Graduate</h1>
          </div>

          <div className="graduate-breadcrumb">
            <div className="graduate-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <span>
                    Programs <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </li>
                <li>
                  <NavLink
                    to="/programs/graduate"
                    className="graduate-current-link"
                  >
                    Graduate
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="graduate-content-section">
        <div className="graduate-content-container">
          <div className="graduate-layout">
            {/* SIDEBAR */}
            <aside className="graduate-sidebar">
              <nav aria-label="Graduate sections">
                <ul>
                  {graduate?.map((section, idx) => (
                    <li key={idx}>
                      <a href={`#${section.sectionId}`}>{section.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* MAIN CONTENT */}
            <div className="graduate-main">
              {graduate?.map((section, idx) => (
                <div
                  key={idx}
                  id={section.sectionId}
                  className="graduate-section"
                >
                  <h2>{section.title}</h2>

                  {/* CONTENT PARAGRAPH AND LISTS */}
                  {section.content &&
                    section.content.map((item, cIdx) => {
                      if (typeof item === "string") {
                        return <p key={cIdx}>{item}</p>;
                      }

                      if (item.list) {
                        return (
                          <ul key={cIdx}>
                            {item.list.map((liText, liIdx) => {
                              const link = item.links
                                ? item.links[liIdx]
                                : null;
                              return (
                                <li key={liIdx}>
                                  {link ? (
                                    <a
                                      href={link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {liText}
                                    </a>
                                  ) : (
                                    liText
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        );
                      }

                      return null;
                    })}

                  {/* PROGRAMS TABLE */}
                  {section.programs && (
                    <div className="graduate-table-wrapper">
                      <table className="graduate-table">
                        <thead>
                          <tr>
                            {section.programs.map((program, pIdx) => (
                              <th key={pIdx}>{program.program}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            {section.programs.map((program, pIdx) => (
                              <td key={pIdx}>
                                <a
                                  href={program.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {program.school}
                                </a>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* VIDEO */}
                  {section.video && (
                    <div className="graduate-video">
                      <iframe
                        src={section.video}
                        title="Graduate video"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}

                  {/* ELEMENT TO PROOF LIST */}
                  {section.elementToProof && (
                    <ul>
                      {section.elementToProof.map((item, eIdx) => (
                        <li key={eIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
