import React from "react";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/whatsapp_image_2024_07_03_at_16_09_20_copy_-3.jpg";

export default function Undergraduate() {
  const {
    data: undergraduate,
    loading,
    error,
  } = useFetch("http://localhost:3001/undergraduate");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div style={{ display: "flex" }}>
      {/* SIDEBAR */}
      <aside style={{ minWidth: "200px", marginRight: "2rem" }}>
        <ul>
          {undergraduate?.map((section, idx) => (
            <li key={idx}>
              <a href={`#${section.sectionId}`}>{section.title}</a>
            </li>
          ))}
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1 }}>
        {/* PAGE HEADING */}
        <section className="page-heading">
          <img src={image} alt="Undergraduate heading" />
        </section>

        {/* PAGE CONTENT */}
        <section className="page-content">
          {undergraduate?.map((section, idx) => (
            <div key={idx} id={section.sectionId}>
              <h2>{section.title}</h2>

              {/* CONTENT PARAGRAPH AND LISTS */}
              {section.content &&
                section.content.map((item, cIdx) => {
                  if (typeof item === "string") {
                    // Plain paragraph
                    return <p key={cIdx}>{item}</p>;
                  } else if (item.list) {
                    // UL with optional links
                    return (
                      <ul key={cIdx}>
                        {item.list.map((liText, liIdx) => {
                          const link = item.links ? item.links[liIdx] : null;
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
                <table>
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
              )}

              {/* VIDEO */}
              {section.video && (
                <iframe
                  width="560"
                  height="315"
                  src={section.video}
                  title="Undergraduate video"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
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
        </section>
      </div>
    </div>
  );
}
