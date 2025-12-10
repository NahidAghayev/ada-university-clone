import "../../styles/cards/CardDean.css";

export default function CardDean(props) {
  return (
    <div className="dean-card">
      <img src={props.item.image} alt={props.item.name} />
      {props.item.text && <p className="dean-text">{props.item.text}</p>}
      <a href={props.item.link} target="_blank" rel="noopener noreferrer">
        <h3>{props.item.name}</h3>
        <p>{props.item.position}</p>
      </a>
    </div>
  );
}
