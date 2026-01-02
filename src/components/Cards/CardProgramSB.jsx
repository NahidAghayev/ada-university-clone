import { NavLink } from "react-router-dom";
import "../../styles/cards/CardProgram.css";

export default function CardProgramSB({ program }) {
  return (
    <div className="card-program">
      <div className="card-program__image">
        <img src={program.image} alt={program.level} loading="lazy" />
      </div>

      <h4 className="card-program__title">{program.level}</h4>

      {program.programs.map((p, idx) => (
        <NavLink
          key={idx}
          to={`/schools/sb/programs/${program.level.toLowerCase()}/${p.id}`}
          className="card-program__link"
        >
          {p.name}
          <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </NavLink>
      ))}
    </div>
  );
}
