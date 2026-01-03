import { NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useEffect, useRef, useState } from "react";
import CardMember from "../../components/Cards/CardMember";
import CardProgram from "../../components/Cards/CardProgram";
import image from "../../assets/images/header_it.jpg";
import "../../styles/SchoolSite.css";

/* ---------------------------
   Helpers: in-view + count up
---------------------------- */

function useInViewOnce(options = { threshold: 0.1 }) {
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

function useCountUp(target, duration = 1400, startWhen = true) {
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
  const [wrapRef, inView] = useInViewOnce({ threshold: 0.1 });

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
  const animatedValue = useCountUp(stat.value, 1400, start);

  return (
    <div className="site-stats-item">
      <div className="site-stats-head">
        <div className="site-stats-icon">
          <img src={stat.image} alt={stat.title} />
        </div>

        <div className="site-stats-count">
          {animatedValue}
          {stat.percent && (
            <span className="site-stats-percent">
              {stat.percent === true ? "%" : stat.percent}
            </span>
          )}
        </div>
      </div>

      <div className="site-stats-bottom">
        <span>{stat.title}</span>
      </div>
    </div>
  );
}

/* ---------------------------
   Page component
---------------------------- */

export default function SchoolsSITE() {
  const {
    data: schoolSITE,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSITE");

  const {
    data: sitePrograms,
    loading: programsLoading,
    error: programsError,
  } = useFetch("http://localhost:3001/schoolSITEPrograms");

  if (loading || programsLoading)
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

  if (error || programsError)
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

  return (
    <div className="site-container">
      {/* PAGE HEADING */}
      <section className="site-page-heading">
        <div className="site-heading-image-wrapper">
          <img
            className="site-heading-image"
            src={image}
            alt="SITE School"
            loading="lazy"
          />
        </div>

        <div className="site-heading-content">
          <div className="site-heading-title">
            <h1>School Of Information Technologies And Engineering</h1>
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
                  <span>
                    Schools <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </li>
                <li>
                  <NavLink
                    to="/about/site-school"
                    className="site-current-link"
                    aria-current="page"
                  >
                    School of IT and Engineering
                  </NavLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* SCHOOL DESCRIPTION */}
      <section id="site-description" className="site-description">
        <div className="site-description-container">
          <div className="site-description-headline">
            <h2 className="site-description-title">
              School of IT and Engineering
            </h2>
          </div>

          {schoolSITE.description?.map((para, idx) => (
            <p className="site-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* STATS SECTION (animated count up) */}
      <section id="site-stats" className="site-stats-section">
        <AnimatedStats stats={schoolSITE.stats} />
      </section>

      {/* PROGRAMS SECTION */}
      <section id="site-programs" className="site-programs">
        <div className="site-programs__container">
          <div className="site-programs__headline">
            <h2 className="site-programs__title">Programs</h2>
          </div>

          <div className="site-programs__items">
            {schoolSITE.programs.slice(0, 2).map((program, idx) => {
              // Add `id` to each subprogram depending on level
              const programWithId = {
                ...program,
                programs: program.programs.map((p, pIdx) => {
                  let found;
                  if (program.level.toLowerCase() === "undergraduate") {
                    found = sitePrograms?.SITEPrograms?.undergraduate?.[pIdx];
                  } else if (program.level.toLowerCase() === "graduate") {
                    found = sitePrograms?.SITEPrograms?.graduate?.[pIdx];
                  }

                  return {
                    ...p,
                    id: found?.id || pIdx.toString(),
                  };
                }),
              };

              return <CardProgram key={idx} program={programWithId} />;
            })}
          </div>
        </div>
      </section>

      {/* DEAN SECTION */}
      <section id="site-dean" className="site-dean">
        {schoolSITE.dean.map((member, idx) => (
          <div key={idx} className="site-dean-container">
            <div className="site-dean-image-col">
              <div className="site-dean-image">
                <img src={member.image} alt={member.name} />
              </div>
            </div>

            <blockquote className="site-dean-quote">
              <p>
                <i className="fa-solid fa-quote-left"></i>
                {member.text}
                <i className="fa-solid fa-quote-right"></i>
              </p>
              <cite className="site-dean-cite">
                <a href={member.link}>{member.name}</a>
                <br />
                <strong className="site-dean-position">
                  {member.position}
                </strong>
              </cite>
            </blockquote>
          </div>
        ))}
      </section>

      {/* FACULTY SECTION */}
      <section id="site-faculty" className="site-faculty">
        <div className="site-faculty__container">
          <div className="site-faculty__row">
            <div className="site-faculty__header">
              <div className="site-headline-border">
                <i className="line-left"></i>
                <h2 className="site-faculty__title">Meet Our Faculty</h2>
                <i className="line-right"></i>
              </div>
              <div className="site-headline-content">
                <p className="site-faculty__description">
                  The School of IT faculty members are recognized experts in
                  their fields and are dedicated to the study and practice of IT
                  and economics. They possess extensive scholarship and
                  real-world experience, bringing depth to classroom
                  discussions.
                </p>
              </div>
            </div>

            {schoolSITE.faculty.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>

      {/* STAFF SECTION */}
      <section id="site-staff" className="site-staff">
        <div className="site-staff__container">
          <div className="site-staff__row">
            <div className="site-staff__header">
              <div className="site-headline-border">
                <i className="line-left"></i>
                <h2 className="site-staff__title">Staff Members</h2>
                <i className="line-right"></i>
              </div>
            </div>

            {schoolSITE.staff.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
