import React from "react";
import useFetch from "../../hooks/useFetch";

export default function AdaUniversity() {
  const {
    data: adaUniversity,
    loading,
    error,
  } = useFetch("http://localhost:3001/aboutAdaUniversity");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error loading data</p>;

  return (
    <div>
      {/* OUR STORY */}
      <div>
        <h2>Our Story</h2>
        {adaUniversity.ourStory?.paragraphs?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* MISSION & VISION */}
      <div>
        {adaUniversity.missionVision?.map((mv, idx) => (
          <div key={idx}>
            <h3>{mv.title}</h3>
            <p>{mv.description}</p>
          </div>
        ))}
      </div>

      {/* CHECKING LISTS */}
      <div>
        {adaUniversity.checkingLists?.map((list, idx) => (
          <div key={idx}>
            <h3>{list.title}</h3>
            <ul>
              {list.items?.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* DIVERSITY */}
      <div>
        <h2>Diversity</h2>
        {adaUniversity.diversity?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* OUR BRAND */}
      <div>
        <h2>Our Brand</h2>
        {adaUniversity.ourBrand?.paragraphs?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* BRAND ASSETS */}
      <div>
        {adaUniversity.brandAssets.map((asset, idx) => (
          <div key={idx}>
            <h3>{asset.title}</h3>
            {asset.image && <img src={asset.image} alt={asset.title} />}
            <p>{asset.description}</p>
            {asset.download && (
              <a
                href={asset.download}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download
              </a>
            )}
          </div>
        ))}
      </div>

      {/* BRAND COLORS */}
      <div>
        <h2>Primary Colors</h2>
        <ul>
          {adaUniversity.brandColors?.map((color, idx) => (
            <li key={idx}>
              {color.name} — {color.hex}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
