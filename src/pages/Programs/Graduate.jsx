import React, { useEffect, useRef, useState } from "react";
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

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const submenuHandleRef = useRef(null);
  const panelRef = useRef(null);

  const slugify = (str = "") =>
    String(str)
      .toLowerCase()
      .trim()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const getSectionId = (section, idx) => {
    const raw = section?.sectionId;
    const id =
      (typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : "") ||
      slugify(section?.title || `section-${idx}`) ||
      `section-${idx}`;
    return id;
  };

  const handleSectionJump = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const scrollToId = () => {
      const el = document.getElementById(id);
      if (!el) return false;

      const NAV_OFFSET = 110; // keep anchor visible under navbar
      const target =
        el.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;

      const currentY = window.pageYOffset;
      const targetY = Math.max(0, Math.round(target));

      const finalY =
        Math.abs(currentY - targetY) < 2 ? Math.max(0, targetY - 1) : targetY;

      window.scrollTo({ top: finalY, behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
      return true;
    };

    requestAnimationFrame(() => {
      const ok = scrollToId();
      if (!ok) {
        setTimeout(() => {
          scrollToId();
        }, 50);
      }
    });
  };

  // Close drawer when clicking outside or ESC
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onDown = (e) => {
      const handle = submenuHandleRef.current;
      const panel = panelRef.current;
      if (!panel) return;

      if (handle && handle.contains(e.target)) return;
      if (panel.contains(e.target)) return;

      setMobileMenuOpen(false);
    };

    const onKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  // ===== Programs matrix helpers (same logic as Undergraduate) =====
  const isProgramsMatrix = (programs) => {
    return (
      Array.isArray(programs) &&
      programs.length > 0 &&
      typeof programs[0] === "object" &&
      programs[0] !== null &&
      "category" in programs[0] &&
      "items" in programs[0]
    );
  };

  const normalizeMatrixItem = (item) => {
    if (typeof item === "string") return { text: item, link: null };
    if (item && typeof item === "object") {
      return { text: item.text ?? "", link: item.link ?? null };
    }
    return { text: "", link: null };
  };

  const toProgramsMatrix = (programs) => {
    if (!Array.isArray(programs) || programs.length === 0) return [];
    if (isProgramsMatrix(programs)) return programs;

    // Convert [{program, school, link}] into [{category: school, items:[{text, link}]}]
    const groups = new Map();
    for (const row of programs) {
      const school = row?.school ?? "";
      const programText = row?.program ?? "";
      const programLink = row?.link ?? null;

      if (!school) continue;
      if (!groups.has(school)) groups.set(school, []);
      groups.get(school).push({ text: programText, link: programLink });
    }

    // Keep a nice order if these exist, otherwise append the rest
    const preferredOrder = [
      "Public and International Affairs",
      "Business",
      "IT and Engineering",
      "Law",
      "Agricultural and Food Sciences",
      "Design and Architecture",
    ];

    const schools = Array.from(groups.keys());
    const orderedSchools = [
      ...preferredOrder.filter((s) => schools.includes(s)),
      ...schools.filter((s) => !preferredOrder.includes(s)),
    ];

    return orderedSchools.map((school) => ({
      category: school,
      items: groups.get(school) || [],
    }));
  };

  const renderProgramsMatrix = (programs) => {
    const columns = programs || [];
    const colCount = columns.length;

    const maxRows = Math.max(
      0,
      ...columns.map((c) => (Array.isArray(c.items) ? c.items.length : 0))
    );

    return (
      <div className="graduate-programs-matrix-wrapper" role="region" aria-label="Programs table">
        <table className="graduate-programs-matrix">
          <thead>
            <tr className="programs-super-header">
              <th colSpan={colCount}>PROGRAMS</th>
            </tr>

            <tr className="programs-column-header">
              {columns.map((col, idx) => (
                <th key={idx} scope="col">
                  {col.category}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: maxRows }).map((_, rowIdx) => (
              <tr key={rowIdx}>
                {columns.map((col, colIdx) => {
                  const rawItem = Array.isArray(col.items) ? col.items[rowIdx] : null;
                  const { text, link } = normalizeMatrixItem(rawItem);

                  return (
                    <td key={colIdx}>
                      {text ? (
                        link ? (
                          <a href={link} target="_blank" rel="noopener noreferrer">
                            {text}
                          </a>
                        ) : (
                          text
                        )
                      ) : (
                        <span className="cell-empty" aria-hidden="true">
                          &nbsp;
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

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
                  <NavLink to="/programs/graduate" className="graduate-current-link">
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
          {/* MOBILE SUBMENU (same as Undergraduate) */}
          <div className="graduate-mobile-submenu">
            <button
              ref={submenuHandleRef}
              type="button"
              className={`graduate-mobile-submenu-handle ${mobileMenuOpen ? "open" : ""}`}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="graduate-mobile-submenu-panel"
            >
              <span className="submenu-handle-inner">
                <span className="submenu-handle-text">Sub menu</span>
                <span className="submenu-handle-dots" aria-hidden="true">
                  •••
                </span>
              </span>
            </button>

            <div
              className={`graduate-mobile-submenu-backdrop ${mobileMenuOpen ? "open" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <div
              id="graduate-mobile-submenu-panel"
              ref={panelRef}
              className={`graduate-mobile-submenu-drawer ${mobileMenuOpen ? "open" : ""}`}
              role="dialog"
              aria-modal="true"
              aria-label="On this page"
            >
              {/* Keep "On this page" + line, NO X */}
              <div className="drawer-header">
                <span>On this page</span>
              </div>

              <ul className="drawer-list">
                {graduate?.map((section, idx) => {
                  const id = getSectionId(section, idx);
                  return (
                    <li key={idx}>
                      <a href={`#${id}`} onClick={(e) => handleSectionJump(e, id)}>
                        {section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="graduate-layout">
            {/* SIDEBAR (desktop) */}
            <aside className="graduate-sidebar">
              <nav aria-label="Graduate sections">
                <ul>
                  {graduate?.map((section, idx) => {
                    const id = getSectionId(section, idx);
                    return (
                      <li key={idx}>
                        <a href={`#${id}`} onClick={(e) => handleSectionJump(e, id)}>
                          {section.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* MAIN CONTENT */}
            <div className="graduate-main">
              {graduate?.map((section, idx) => {
                const id = getSectionId(section, idx);

                return (
                  <div key={idx} id={id} className="graduate-section">
                    <h2>{section.title}</h2>

                    {/* CONTENT PARAGRAPH AND LISTS */}
                    {section.content &&
                      section.content.map((item, cIdx) => {
                        if (typeof item === "string") return <p key={cIdx}>{item}</p>;

                        if (item.list) {
                          return (
                            <ul key={cIdx}>
                              {item.list.map((liText, liIdx) => {
                                const link = item.links ? item.links[liIdx] : null;
                                return (
                                  <li key={liIdx}>
                                    {link ? (
                                      <a href={link} target="_blank" rel="noopener noreferrer">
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

                    {/* PROGRAMS MATRIX TABLE */}
                    {section.programs && renderProgramsMatrix(toProgramsMatrix(section.programs))}

                    {/* VIDEO */}
                    {section.video && (
                      <div className="graduate-video">
                        <iframe src={section.video} title="Graduate video" allowFullScreen></iframe>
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
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
