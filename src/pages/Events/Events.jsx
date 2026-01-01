import { useSearchParams, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import CardEvent from "../../components/Cards/CardEvent";
import "../../styles/Events.css";
import eventImage from "../../assets/images/events-detail.jpg";

export default function Events() {
  const {
    data: events,
    loading,
    error,
  } = useFetch("http://localhost:3001/events");

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1");
  const itemsPerPage = 12;

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <p style={{ fontSize: "30px" }}>Loading...</p>
      </div>
    );
  if (error)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "80px",
        }}
      >
        <p style={{ fontSize: "30px", color: "red" }}>
          Error Load the Events Page
        </p>
      </div>
    );

  const totalPages = Math.ceil(events.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentEvents = events.slice(startIdx, startIdx + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setSearchParams({ page });
    }
  };

  return (
    <div className="events-page-container">
      {/* Page Heading */}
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
                  <NavLink to="/events" className="events-current-link">
                    Events
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="events-listing-section">
        <div className="events-listing-container">
          <div className="events-listing-row">
            <div className="events-listing-main">
              <div className="events-listing-grid">
                {currentEvents.map((item) => (
                  <CardEvent key={item.id} eventItem={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pagination */}
      <section className="events-pagination-section">
        <div className="events-pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <i className="fa-solid fa-angle-left"></i>
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (page) => {
              if (
                page === 1 ||
                page === 2 ||
                page === totalPages ||
                (page >= currentPage - 3 && page <= currentPage + 3)
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={page === currentPage ? "active" : ""}
                  >
                    {page}
                  </button>
                );
              } else if (page === currentPage - 4 || page === currentPage + 4) {
                return <span key={page}>...</span>;
              }
              return null;
            }
          )}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </section>
    </div>
  );
}
