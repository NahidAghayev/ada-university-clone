import useFetch from "../../hooks/useFetch";
import CardMember from "../../components/Cards/CardMember";
import CardDean from "../../components/Cards/CardDean";
import CardProgram from "../../components/Cards/CardProgram";
import image from "../../assets/images/header_business.jpg";
import "../../styles/SchoolSb.css";

export default function SchoolsSB() {
  const {
    data: schoolSB,
    loading,
    error,
  } = useFetch("http://localhost:3001/schoolSB");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div className="sb-container">
      {/* PAGE HEADING */}
      <section className="page-heading">
        <img src={image} alt="School of Business" />
      </section>

      {/* SCHOOL DESCRIPTION */}
      <section id="description" className="school-description">
        <h2>School of Business</h2>
        <p>{schoolSB.description}</p>
        {schoolSB.descriptionLinks &&
          schoolSB.descriptionLinks.map((link, idx) => (
            <p key={idx}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                More Info
              </a>
            </p>
          ))}
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="school-stats">
        {schoolSB.stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <img src={stat.image} alt={stat.title} />
            <h4>{stat.value}</h4>
            <p>{stat.title}</p>
          </div>
        ))}
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="school-programs">
        <h2>Programs</h2>
        {schoolSB.programs.map((program, idx) => (
          <CardProgram key={idx} program={program} />
        ))}
      </section>

      {/* DEAN SECTION */}
      <section id="dean" className="school-dean">
        {schoolSB.dean.map((member, idx) => (
          <CardDean key={idx} item={member} />
        ))}
      </section>

      {/* FACULTY SECTION */}
      <section id="faculty" className="school-faculty">
        {schoolSB.faculty.map((member, idx) => (
          <CardMember key={idx} item={member} />
        ))}
      </section>

      {/* STAFF SECTION */}
      <section id="staff" className="school-staff">
        {schoolSB.staff.map((member, idx) => (
          <CardMember key={idx} item={member} />
        ))}
      </section>
    </div>
  );
}
