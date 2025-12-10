import "../../styles/cards/CardNews.css";
import { Link } from "react-router-dom";

export default function CardNews({ newsItem }) {
  return (
    <div className="card-news">
      <Link to={`/news/${newsItem.id}`}>
        <img src={newsItem.image} alt={newsItem.title} />
        <div className="news-info">
          <span className="category">{newsItem.category}</span>
          <h3 className="title">{newsItem.title}</h3>
        </div>
      </Link>
    </div>
  );
}
