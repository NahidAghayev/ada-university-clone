import "../../styles/cards/CardMember.css";

export default function CardMember({ item }) {
  return (
    <div className="card-member">
      <a href={item.link} target="_blank" rel="noopener noreferrer">
        <img src={item.image} alt={item.name} />
        <div className="card-member-info">
          <h4>{item.name}</h4>
          {item.position && <p>{item.position}</p>}
          {item.department && <p>{item.department}</p>}
        </div>
      </a>
    </div>
  );
}
