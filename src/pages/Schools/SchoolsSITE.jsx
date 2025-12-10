import useFetch from "../../hooks/useFetch";
import CardMember from "../../components/Cards/CardMember";
import CardProgram from "../../components/Cards/CardProgram";
import CardDean from "../../components/Cards/CardDean";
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
      <section className="page-heading">
        <img src={image} alt="SITE School" />
      </section>

      {/* SCHOOL DESCRIPTION */}
      <section id="description" className="school-description">
        <h2>School of IT and Engineering</h2>
        {schoolSITE.description?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="school-stats">
        {schoolSITE.stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <img src={stat.image} alt={stat.title} />
            <h4>
              {stat.value}
              {stat.percent ? stat.percent : ""}
            </h4>
            <p>{stat.title}</p>
          </div>
        ))}
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="school-programs">
        <h2>Programs</h2>
        {schoolSITE.programs.map((program, idx) => (
          <CardProgram key={idx} program={program} />
        ))}
      </section>

      {/* DEAN SECTION */}
      <section id="dean" className="school-dean">
        {schoolSITE.dean.map((member, idx) => (
          <CardDean key={idx} item={member} />
        ))}
      </section>

      {/* FACULTY SECTION */}
      <section id="faculty" className="school-faculty">
        {schoolSITE.faculty.map((member, idx) => (
          <CardMember key={idx} item={member} />
        ))}
      </section>

      {/* STAFF SECTION */}
      <section id="staff" className="school-staff">
        {schoolSITE.staff.map((member, idx) => (
          <CardMember key={idx} item={member} />
        ))}
      </section>
    </div>
  );
}
