import { useSearchParams } from "react-router-dom";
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

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading events</p>;

  const totalPages = Math.ceil(events.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentEvents = events.slice(startIdx, startIdx + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setSearchParams({ page });
    }
  };

  return (
    <div>
      <div className="heading-content">
        <img src={eventImage} alt="Event Heading Image" />
      </div>

      <div className="events-grid">
        {currentEvents.map((item) => (
          <CardEvent key={item.id} eventItem={item} />
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <i className="fa-solid fa-angle-left"></i>
        </button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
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
                className={page === currentPage ? " active" : ""}
              >
                {page}
              </button>
            );
          } else if (page === currentPage - 4 || page === currentPage + 4) {
            return <span key={page}>...</span>;
          }
          return null;
        })}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <i className="fa-solid fa-angle-right"></i>
        </button>
      </div>
    </div>
  );
}
