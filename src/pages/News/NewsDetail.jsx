import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "../../styles/NewsDetail.css";

export default function NewsDetail() {
  const { id } = useParams();
  const { data: news, loading, error } = useFetch("http://localhost:3001/news");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading news</p>;

  const newsItem = news.find((item) => item.id === id);

  if (!newsItem) return <p>News not found</p>;

  return (
    <div className="news-detail">
      {/* Head content */}
      <div className="head-content">
        <img src={newsItem.image} alt={newsItem.title} />
        <h2>{newsItem.title}</h2>
      </div>

      {/* Body content */}
      <div className="body-content">
        {newsItem.detail?.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Gallery */}
      {newsItem.gallery && newsItem.gallery.length > 0 && (
        <div className="gallery">
          {newsItem.gallery.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${newsItem.title} gallery ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
