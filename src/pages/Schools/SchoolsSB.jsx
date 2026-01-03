import useFetch from "../../hooks/useFetch";
import { NavLink } from "react-router-dom";
import CardMember from "../../components/Cards/CardMember";
import CardProgramSB from "../../components/Cards/CardProgramSB";
import image from "../../assets/images/header_business.jpg";
import "../../styles/SchoolSb.css";

export default function SchoolsSB() {
  const {
    data: schoolSB,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSB");

  const {
    data: sbPrograms,
    loading: programsLoading,
    error: programsError,
  } = useFetch("http://localhost:3001/schoolSBPrograms");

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
          Error Load the School of Business Page
        </p>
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
            alt="School of Business"
          />
        </div>

        <div className="sb-heading-content">
          <div className="sb-heading-title">
            <h1>School of Business</h1>
          </div>

          <div className="sb-breadcrumb">
            <div className="sb-heading-container">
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
                  <NavLink to="/about/sb-school" className="sb-current-link">
                    School of Business
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SCHOOL DESCRIPTION */}
      <section id="sb-description" className="sb-description">
        <div className="sb-description-container">
          <div className="sb-description-headline">
            <h2 className="sb-description-title">School of Business</h2>
          </div>
          {schoolSB.descriptionParagraphs?.map((para, idx) => (
            <p className="sb-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="sb-stats-section">
        <div className="sb-stats-container">
          <div className="sb-stats-list">
            {schoolSB.stats?.map((stat, idx) => (
              <div key={idx} className="sb-stats-item">
                <div className="sb-stats-head">
                  <div className="sb-stats-icon">
                    <img src={stat.image} alt={stat.title} />
                  </div>
                  <div className="sb-stats-count">{stat.value}</div>
                  {stat.percent && (
                    <div className="sb-stats-percent">
                      {stat.percent === true ? "%" : stat.percent}
                    </div>
                  )}
                </div>
                <div className="sb-stats-bottom">
                  <span>{stat.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="sb-programs">
        <div className="sb-programs__container">
          <div className="sb-programs__headline">
            <h2 className="sb-programs__title">Programs</h2>
          </div>

          <div className="sb-programs__items">
            {schoolSB.programs.map((program, idx) => {
              // Add `id` to each subprogram depending on level
              const programWithId = {
                ...program,
                programs: program.programs.map((p, pIdx) => {
                  let found;
                  if (program.level.toLowerCase() === "undergraduate") {
                    found = sbPrograms?.SBPrograms?.undergraduate?.[pIdx];
                  } else if (program.level.toLowerCase() === "graduate") {
                    found = sbPrograms?.SBPrograms?.graduate?.[pIdx];
                  }

                  return {
                    ...p,
                    id: found?.id || pIdx.toString(),
                  };
                }),
              };

              return <CardProgramSB key={idx} program={programWithId} />;
            })}
          </div>
        </div>
      </section>

      {/* DEAN SECTION */}
      <section id="dean" className="sb-dean">
        {schoolSB.dean.map((member, idx) => (
          <div key={idx} className="sb-dean-container">
            <div className="sb-dean-image-col">
              <div className="sb-dean-image">
                <img src={member.image} alt={member.name} />
              </div>
            </div>
            <blockquote className="sb-dean-quote">
              <p>
                <i className="fa-solid fa-quote-left"></i>
                {member.text}
                <i className="fa-solid fa-quote-right"></i>
              </p>
              <cite className="sb-dean-cite">
                <a href={member.link}>{member.name}</a>
                <br />
                <strong className="sb-dean-position">{member.position}</strong>
              </cite>
            </blockquote>
          </div>
        ))}
      </section>

      {/* FACULTY SECTION */}
      <section id="faculty" className="sb-faculty">
        <div className="sb-faculty__container">
          <div className="sb-faculty__row">
            <div className="sb-faculty__header">
              <div className="sb-headline-border">
                <i className="line-left"></i>
                <h2 className="sb-faculty__title">Meet Our Faculty</h2>
                <i className="line-right"></i>
              </div>
              <div className="sb-headline-content">
                <p className="sb-faculty__description">
                  The School of Business faculty members are recognized experts
                  in their fields and are dedicated to the study and practice of
                  business and economics. They possess an extensive scholarship
                  and wide-ranging real-world experience, which brings breadth
                  and depth to classroom discussions.
                </p>
              </div>
            </div>

            {schoolSB.faculty.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>

      {/* STAFF SECTION */}
      <section id="staff" className="sb-staff">
        <div className="sb-staff__container">
          <div className="sb-staff__row">
            <div className="sb-staff__header">
              <div className="sb-headline-border">
                <i className="line-left"></i>
                <h2 className="sb-staff__title">Staff Members</h2>
                <i className="line-right"></i>
              </div>
            </div>

            {schoolSB.staff.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
