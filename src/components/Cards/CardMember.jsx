import "../../styles/cards/CardMember.css";

export default function CardMember({ item }) {
  return (
    <div className="card-member">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="card-member__link"
      >
        {/* Image */}
        <div className="card-member__image">
          <img src={item.image} alt={item.name} loading="lazy" />
        </div>

        {/* Title */}
        <div className="card-member__title">{item.name}</div>

        {/* Description */}
        <div className="card-member__description">
          {item.position && <b>{item.position}</b>}
          {item.position && item.department && <br />}
          {item.department && item.department}
        </div>
      </a>
    </div>
  );
}
