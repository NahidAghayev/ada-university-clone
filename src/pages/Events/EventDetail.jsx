import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "../../styles/EventDetail.css";
import eventImage from "../../assets/images/events-detail.jpg";

export default function EventDetail() {
  const { id } = useParams();
  const {
    data: events,
    loading,
    error,
  } = useFetch("http://localhost:3001/events");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading event</p>;

  const eventItem = events.find((event) => event.id === id);

  if (!eventItem) return <p>Event not found</p>;

  const { title, image, detail } = eventItem;
  const { date, time, category, openTo } = detail.info;
  const { text } = detail;

  return (
    <div className="event-detail">
      <div className="page-heading">
        <img src={eventImage} alt="Event Heading Image" />
      </div>

      <div className="head-content">
        <img src={image} alt={title} />
        <h2>{title}</h2>
      </div>

      <div className="event-info">
        <span className="category">Category: {category}</span>
        <span className="date">Date: {date}</span>
        {time && <span className="time">Time: {time}</span>}
        <span className="open-to">Open to: {openTo}</span>
      </div>

      <div className="body-content">
        {text?.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
