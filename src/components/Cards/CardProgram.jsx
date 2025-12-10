import "../../styles/cards/CardProgram.css";

export default function CardProgram(props) {
  return (
    <div className="card-program">
      <img src={props.program.image} alt={props.program.level} />
      <h3>{props.program.level}</h3>
      <ul>
        {props.program.programs.map((p, idx) => (
          <li key={idx}>
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              {p.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
