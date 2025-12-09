import React from "react";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/graduate_01.jpg";

export default function Graduate() {
  const {
    data: graduate,
    loading,
    error,
  } = useFetch("http://localhost:3001/graduate");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div style={{ display: "flex" }}>
      {/* SIDEBAR */}
      <aside style={{ minWidth: "200px", marginRight: "2rem" }}>
        <ul>
          {graduate?.map((section, idx) => (
            <li key={idx}>
              <a href={`#${section.sectionId}`}>{section.title}</a>
            </li>
          ))}
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1 }}>
        {/* PAGE HEADING */}
        <section className="page-heading">
          <img src={image} alt="Graduate heading" />
        </section>

        {/* PAGE CONTENT */}
        <section className="page-content">
          {graduate?.map((section, idx) => (
            <div key={idx} id={section.sectionId}>
              <h2>{section.title}</h2>

              {/* CONTENT PARAGRAPH */}
              {section.content && <p>{section.content}</p>}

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
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
