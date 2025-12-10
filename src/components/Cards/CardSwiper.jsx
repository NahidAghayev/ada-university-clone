import "../../styles/cards/CardSwiper.css";

export default function CardSwiper({ item, className }) {
  return (
    <div className={`swiper-card ${className || ""}`}>
      <img src={item.image} alt={item.title} className="swiper-image" />
      {item.category && <div className="tag">{item.category}</div>}
      <div className="swiper-content">
        <a href={item.link} target="_blank" rel="noopener noreferrer">
          <h3>{item.title}</h3>
        </a>
        <br />
        <a href={item.link} target="_blank" rel="noopener noreferrer">
          READ MORE <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  );
}
