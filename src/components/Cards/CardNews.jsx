import "../../styles/cards/CardNews.css";
import { NavLink } from "react-router-dom";

export default function CardNews({ newsItem }) {
  return (
    <div className="card-news">
      <NavLink to={`/news/${newsItem.id}`} className="news-link">
        <div className="news-image">
          <img src={newsItem.image} alt={newsItem.title} />
        </div>
        <div className="news-footer">
          <div className="news-category">
            <span className="category">
              <i class="fa-solid fa-layer-group"></i>
              {newsItem.category}
            </span>
          </div>
          <div className="news-title">{newsItem.title}</div>
        </div>
      </NavLink>
    </div>
  );
}
