import { Link } from "react-router-dom";
import "../../styles/cards/CardEvent.css";

export default function CardEvent({ eventItem }) {
  const { id, title, image, link, detail } = eventItem;
  const { category, date, time } = detail.info;

  return (
    <div className="card-event">
      <Link to={`/events/${id}`} className="event-link">
        <div className="event-image">
          <img src={image} alt={title} />
        </div>
        <div className="event-footer">
          <div className="event-category">
            <span className="category">
              <i className="fa-solid fa-layer-group"></i>
              {category}
            </span>
            {time && (
              <span className="event-date">
                <i class="fa-solid fa-calendar"></i>
                {date}
              </span>
            )}
            {time && (
              <span className="event-time">
                <i class="fa-solid fa-clock"></i>
                {time}
              </span>
            )}
          </div>
          <div className="event-title">{title}</div>
        </div>
      </Link>
    </div>
  );
}
