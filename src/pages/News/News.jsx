import { useSearchParams } from "react-router-dom";
import { NavLink } from "react-router-dom";
import CardNews from "../../components/Cards/CardNews";
import useFetch from "../../hooks/useFetch";
import "../../styles/News.css";

export default function News() {
  const { data: news, loading, error } = useFetch("http://localhost:3001/news");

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
          Error Load the News Page
        </p>
      </div>
    );

  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentNews = news.slice(startIdx, startIdx + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setSearchParams({ page });
    }
  };

  return (
    <div className="news-container">
      <section className="news-page-heading">
        <div className="news-heading-content">
          <div className="news-heading-title">
            <h1>News</h1>
          </div>

          <div className="news-breadcrumb">
            <div className="news-heading-container">
              <ul>
                <li>
                  <NavLink to="/">
                    Home <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/news" className="news-current-link">
                    News
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* News cards grid */}
      <section className="news-listing-section">
        <div className="news-listing-container">
          <div className="news-listing-row">
            <div className="news-listing-main">
              <div className="news-listing-grid">
                {currentNews.map((item) => (
                  <CardNews key={item.id} newsItem={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pagination controls */}
      <section className="pagination-section">
        <div className="pagination">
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
                    className={page === currentPage ? " active" : ""}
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
