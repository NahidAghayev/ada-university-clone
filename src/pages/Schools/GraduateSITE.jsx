import { useParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import image from "../../assets/images/header_it.jpg";
import "../../styles/GraduateSITE.css";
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
    <div className="site-stats-container" ref={wrapRef}>
      <div className="site-stats-list">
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
    <div className="site-stats-item">
      <div className="site-stats-head">
        <div className="site-stats-count">
          {animatedValue}
          {stat.percent && <span>{stat.percent === true ? "%" : stat.percent}</span>}
        </div>
      </div>

      <div className="site-stats-bottom">
        <span>{stat.label}</span>
      </div>
    </div>
  );
}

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
  const program = sitePrograms?.SITEPrograms?.graduate?.find((p) => p.id === id);

  // Program not found
  if (!program) return <NotFound />;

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

      {/* STATS SECTION (animated count up) */}
      <section className="site-stats-section">
        <AnimatedStats stats={program.stats} />
      </section>

      {/* CURRICULUM SECTION */}
      {program.curriculum && program.curriculum.length > 0 && (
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
      )}
    </div>
  );
}
