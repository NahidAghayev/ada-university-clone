import React from "react";
import { NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/whatsapp_image_2024_07_03_at_16_09_20_copy_-3.jpg";
import "../../styles/Undergraduate.css";

export default function Undergraduate() {
  const {
    data: undergraduate,
    loading,
    error,
  } = useFetch("http://localhost:3001/undergraduate");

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
          Error Load the Undergraduate Page
        </p>
      </div>
    );

  return (
    <div className="undergraduate-page-container">
      {/* Page Heading */}
      <section className="undergraduate-page-heading">
        <img src={image} alt="Undergraduate heading" />
        <div className="undergraduate-heading-content">
          <div className="undergraduate-heading-title">
            <h1>Undergraduate</h1>
          </div>

          <div className="undergraduate-breadcrumb">
            <div className="undergraduate-heading-container">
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
                    to="/programs/undergraduate"
                    className="undergraduate-current-link"
                  >
                    Undergraduate
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="undergraduate-content-section">
        <div className="undergraduate-content-container">
          <div className="undergraduate-layout">
            {/* SIDEBAR */}
            <aside className="undergraduate-sidebar">
              <nav aria-label="Undergraduate sections">
                <ul>
                  {undergraduate?.map((section, idx) => (
                    <li key={idx}>
                      <a href={`#${section.sectionId}`}>{section.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* MAIN CONTENT */}
            <div className="undergraduate-main">
              {undergraduate?.map((section, idx) => (
                <div
                  key={idx}
                  id={section.sectionId}
                  className="undergraduate-section"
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
                    <div className="undergraduate-table-wrapper">
                      <table className="undergraduate-table">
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
                    <div className="undergraduate-video">
                      <iframe
                        src={section.video}
                        title="Undergraduate video"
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
