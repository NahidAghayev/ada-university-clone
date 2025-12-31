import { NavLink, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "../../styles/NewsDetail.css";
import NotFound from "../NotFound";

export default function NewsDetail() {
  const { id } = useParams();
  const {
    data: news,
    loading,
    error,
  } = useFetch("http://localhost:3001/news");

  if (loading) return <p>Loading...</p>;

  // If fetch failed, show 404 page
  if (error) return <NotFound />;

  // Be safe in case `news` isn't an array
  if (!Array.isArray(news)) return <NotFound />;

  // Route param id is a string; normalize both sides
  const newsItem = news.find((item) => String(item.id) === String(id));

  // If nothing matches, show your 404 page
  if (!newsItem) return <NotFound />;

  return (
    <div className="news-detail-page-container">
      <section className="news-detail-heading">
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
                  <NavLink to="/news">
                    News <i className="fa-solid fa-chevron-right"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink className="news-current-link">
                    {newsItem.category}
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="news-detail-section">
        <div className="news-detail-container">
          <div className="news-detail-row">
            <div className="news-detail-col">
              <div className="news-detail-inner-row">
                {/* Head content */}
                <div className="news-detail-head">
                  <img src={newsItem.image} alt={newsItem.title} />
                  <h2>{newsItem.title}</h2>

                  {/* Category info */}
                  {newsItem.category && (
                    <div className="news-detail-event-info">
                      <div className="news-detail-event-left">
                        <div className="news-detail-event-cat">
                          <span>
                            <i className="fa-solid fa-layer-group"></i>
                            {newsItem.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Body content */}
                <div className="news-detail-body">
                  {newsItem.detail?.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Gallery */}
                {newsItem.gallery && newsItem.gallery.length > 0 && (
                  <div className="news-detail-gallery">
                    {newsItem.gallery.map((img, idx) => (
                      <a
                        key={idx}
                        href={img}
                        className="news-detail-gallery-item"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={img}
                          alt={`${newsItem.title} gallery ${idx + 1}`}
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
