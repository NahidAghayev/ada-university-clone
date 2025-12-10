import useFetch from "../../hooks/useFetch";

export default function ItalyAzerbaijanUniversity() {
  const {
    data: IAU,
    loading,
    error,
  } = useFetch("http://localhost:3001/aboutItalyAzerbaijanUniversity");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div>
      <section className="page-heading">
        <img src={IAU.heroImage.image} alt="IAU-image" />
        <div className="heading-content"></div>
      </section>

      {/* About US */}
      <section>
        <h2>About Us</h2>
        {IAU.aboutUs?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </section>

      {/* Campuse & Schools */}
      <section>
        {IAU.campusSchools?.map((mv, idx) => (
          <div key={idx}>
            <h3>{mv.title}</h3>
            <p>{mv.description}</p>
          </div>
        ))}
      </section>

      {/* LISTS */}
      <section>
        {IAU.lists?.map((list, idx) => (
          <div key={idx}>
            <h3>{list.title}</h3>
            <ul>
              {list.items?.map((item, j) => (
                <li key={j}>
                  {item.iconClass && (
                    <i className={item.iconClass}>
                      <span className="icon">&nbsp;</span>
                    </i>
                  )}{" "}
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
