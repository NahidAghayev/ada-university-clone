import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_business.jpg";
import "../../styles/GraduateSB.css";
import NotFound from "../NotFound";
import { useEffect, useRef, useState } from "react";

/* ---------------------------
   Helpers: in-view + count up
---------------------------- */

function useInViewOnce(options = { threshold: 0.03 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, options);

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return [ref, inView];
}

function useCountUp(target, duration = 900, startWhen = true) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!startWhen) return;

    const end =
      typeof target === "number"
        ? target
        : Number(String(target).replace(/[^\d.-]/g, ""));

    if (!Number.isFinite(end)) {
      setValue(0);
      return;
    }

    let startTime = null;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (time) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(t);

      setValue(Math.round(end * eased));

      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    setValue(0);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startWhen]);

  return value;
}

/* ---------------------------
   Animated stats components
---------------------------- */

function AnimatedStats({ stats }) {
  const [wrapRef, inView] = useInViewOnce({ threshold: 0.03 });

  return (
    <div className="sb-stats-container" ref={wrapRef}>
      <div className="sb-stats-list">
        {stats?.map((stat, idx) => (
          <AnimatedStat key={idx} stat={stat} start={inView} />
        ))}
      </div>
    </div>
  );
}

function AnimatedStat({ stat, start }) {
  const animatedValue = useCountUp(stat.value, 1500, start);

  return (
    <div className="sb-stats-item">
      <div className="sb-stats-head">
        <div className="sb-stats-count">
          {animatedValue}
          {stat.percent && <span>{stat.percent === true ? "%" : stat.percent}</span>}
        </div>
      </div>

      <div className="sb-stats-bottom">
        <span>{stat.label}</span>
      </div>
    </div>
  );
}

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

      {/* STATS SECTION (animated count up) */}
      <section className="sb-stats-section">
        <AnimatedStats stats={program.stats} />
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
