import { useState } from "react";

export default function AlumniVideo({ thumbnail, video }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      {!isPlaying && (
        <div
          className="play-button"
          onClick={() => setIsPlaying(true)}
          style={{
            cursor: "pointer",
            position: "relative",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80px",
              height: "80px",
              backgroundColor: "#ec4899",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translate(-50%, -50%) scale(1.1)";
              e.currentTarget.style.backgroundColor = "#db2777";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translate(-50%, -50%) scale(1)";
              e.currentTarget.style.backgroundColor = "#ec4899";
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="white"
              style={{ marginLeft: "4px" }}
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              zIndex: 1,
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
            }}
          />
          <img
            src={thumbnail}
            alt="Alumni Video Thumbnail"
            id="youtube-cover-player"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              aspectRatio: "16/9",
            }}
          />
        </div>
      )}

      {isPlaying && (
        <iframe
          width="100%"
          src={video + "?autoplay=1&rel=0"}
          title="Alumni Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{
            width: "100%",
            aspectRatio: "16/9",
            borderRadius: "8px",
            border: "none",
          }}
          id="youtube-player"
        />
      )}
    </>
  );
}
