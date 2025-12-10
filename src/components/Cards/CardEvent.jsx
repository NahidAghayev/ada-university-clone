import { Link } from "react-router-dom";
import "../../styles/cards/CardEvent.css";

export default function CardEvent({ eventItem }) {
  const { id, title, image, detail } = eventItem;
  const { date, time } = detail.info;

  return (
    <div className="card-event">
      <Link to={`/events/${id}`}>
        <img src={image} alt={title} />
        <div className="event-info">
          <span className="date">{date}</span>
          {time && <span className="time">{time}</span>}
          <h3 className="title">{title}</h3>
        </div>
      </Link>
    </div>
  );
}
