import { useSearchParams } from "react-router-dom";
import CardNews from "../../components/Cards/CardNews";
import useFetch from "../../hooks/useFetch";

export default function News() {
  const { data: news, loading, error } = useFetch("http://localhost:3001/news");

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1");
  const itemsPerPage = 12;

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading news</p>;

  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentNews = news.slice(startIdx, startIdx + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setSearchParams({ page });
    }
  };

  return (
    <div>
      {/* News cards grid */}
      <div className="news-grid">
        {currentNews.map((item) => (
          <CardNews key={item.id} newsItem={item} />
        ))}
      </div>

      {/* Pagination controls */}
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
