import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { NavLink } from "react-router-dom";
import "../../styles/EventDetail.css";
import eventImage from "../../assets/images/events-detail.jpg";
import NotFound from "../NotFound"; // ⬅️ import your 404 page

export default function EventDetail() {
  const { id } = useParams();

  const {
    data: events,
    loading,
    error,
  } = useFetch("http://localhost:3001/events");

  if (loading) return <p>Loading...</p>;

  // If the fetch itself fails, show the 404 page
  if (error) return <NotFound />;

  // Be safe in case events is not an array
  if (!Array.isArray(events)) return <NotFound />;

  // Route param `id` is a string, so we normalize the event id to string too
  const eventItem = events.find((event) => String(event.id) === String(id));

  // If no event matches, show your 404 page
  if (!eventItem) return <NotFound />;

  const { title, image, detail } = eventItem;
  const { date, time, category, openTo } = detail.info;
  const { text } = detail;

  return (
    <div className="event-detail-page-container">
      <section className="events-page-heading">
        <img src={eventImage} alt="Event Heading" />
        <div className="events-heading-content">
          <div className="events-heading-title">
            <h1>Events</h1>
          </div>

          <div className="events-breadcrumb">
            <div className="events-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/events">
                    Events<i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink className="events-current-link">{category}</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="events-detail-section">
        <div className="events-detail-container">
          <div className="events-detail-row">
            <div className="events-detail-col">
              <div className="events-detail-inner-row">
                {/* Head content */}
                <div className="events-detail-head">
                  <img src={image} alt={title} />
                  <h2>{title}</h2>

                  {/* Event info */}
                  <div className="events-detail-event-info">
                    <div className="events-detail-event-left">
                      <div className="events-detail-event-cat">
                        <span className="category">{category}</span>
                        <span className="event-date">{date}</span>
                        {time && <span className="event-time">{time}</span>}
                        {openTo && (
                          <span className="event-open">{openTo}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body content */}
                <div className="events-detail-body">
                  {text?.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
