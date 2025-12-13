import useFetch from "../../hooks/useFetch";
import { NavLink } from "react-router-dom";
import CardMember from "../../components/Cards/CardMember";
import CardProgram from "../../components/Cards/CardProgram";
import image from "../../assets/images/header_it.jpg";
import "../../styles/SchoolSite.css";

export default function SchoolsSITE() {
  const {
    data: schoolSITE,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSITE");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div className="site-container">
      {/* PAGE HEADING */}
      <section className="site-page-heading">
        {/* Image Wrapper */}
        <div className="site-heading-image-wrapper">
          <img
            className="site-heading-image"
            src={image}
            alt="SITE School"
            loading="lazy"
          />
        </div>

        {/* Heading Content */}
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
          {/* Headline */}
          <div className="site-description-headline">
            <h2 className="site-description-title">
              School of IT and Engineering
            </h2>
          </div>

          {/* Paragraphs */}
          {schoolSITE.description?.map((para, idx) => (
            <p className="site-description-paragraph" key={idx}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="site-stats" className="site-stats-section">
        <div className="site-stats-container">
          {/* Row 1 */}
          <div className="site-stats-row">
            {schoolSITE.stats.slice(0, 3).map((stat, idx) => (
              <div key={idx} className="site-stats-item">
                <div className="site-stats-head">
                  <div className="site-stats-icon">
                    <img src={stat.image} alt={stat.title} />
                  </div>
                  <div className="site-stats-count">
                    {stat.value}
                    {stat.percent && (
                      <span className="site-stats-percent">{stat.percent}</span>
                    )}
                  </div>
                </div>
                <div className="site-stats-bottom">
                  <span>{stat.title}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="site-stats-row site-stats-row--spaced">
            {schoolSITE.stats.slice(3, 6).map((stat, idx) => (
              <div key={idx} className="site-stats-item">
                <div className="site-stats-head">
                  <div className="site-stats-icon">
                    <img src={stat.image} alt={stat.title} />
                  </div>
                  <div className="site-stats-count">
                    {stat.value}
                    {stat.percent && (
                      <span className="site-stats-percent">{stat.percent}</span>
                    )}
                  </div>
                </div>
                <div className="site-stats-bottom">
                  <span>{stat.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="site-programs" className="site-programs">
        <div className="site-programs__container">
          {/* Headline */}
          <div className="site-programs__headline">
            <h2 className="site-programs__title">Programs</h2>
          </div>

          {/* Program Cards */}
          <div className="site-programs__items">
            {schoolSITE.programs.slice(0, 2).map((program, idx) => (
              <CardProgram key={idx} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Dean Section */}
      <section id="site-dean" className="site-dean">
        {schoolSITE.dean.map((member, idx) => (
          <div key={idx} className="site-dean-container">
            {/* Image Column */}
            <div className="site-dean-image-col">
              <div className="site-dean-image">
                <img src={member.image} alt={member.name} />
              </div>
            </div>

            {/* Quote Section */}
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
          {/* Row wrapper contains both header and cards */}
          <div className="site-faculty__row">
            {/* Headline */}
            <div className="site-faculty__header">
              <div className="site-headline-border">
                <i className="line-left"></i>
                <h2 className="site-faculty__title">Meet Our Faculty</h2>
                <i className="line-right"></i>
              </div>
              <div className="site-headline-content">
                <p className="site-faculty__description">
                  The School of it faculty members are recognized experts in
                  their fields and are dedicated to the study and practice of it
                  and economics. They possess an extensive scholarship and
                  wide-ranging real-world experience, which brings breadth and
                  depth to classroom discussions.
                </p>
              </div>
            </div>

            {/* Faculty Cards */}
            {schoolSITE.faculty.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>

      {/* STAFF SECTION */}
      <section id="site-staff" className="site-staff">
        <div className="site-staff__container">
          {/* Row wrapper contains both header and cards */}
          <div className="site-staff__row">
            {/* Headline */}
            <div className="site-staff__header">
              <div className="site-headline-border">
                <i className="line-left"></i>
                <h2 className="site-staff__title">Staff Members</h2>
                <i className="line-right"></i>
              </div>
            </div>

            {/* Staff Cards */}
            {schoolSITE.staff.map((member, idx) => (
              <CardMember key={idx} item={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
