import React, { useEffect, useState, useMemo } from "react";
import { get, post, remove } from "../services/apiService";
import "../styles/Manage.css";

const ManageNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [gallery, setGallery] = useState("");
  const [itemId, setItemId] = useState("");
  const [category, setCategory] = useState("");
  const [link, setLink] = useState("");
  const [detail, setDetail] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await get("/news");
      setNews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  const filteredNews = useMemo(() => {
    if (!debouncedSearch) return news;
    const q = debouncedSearch.toLowerCase();
    return news.filter((n) => {
      const title = (n.title || "").toLowerCase();
      const detailText = Array.isArray(n.detail)
        ? n.detail.join(" ").toLowerCase()
        : (n.detail || "").toLowerCase();
      const linkText = (n.link || "").toLowerCase();
      return (
        title.includes(q) || detailText.includes(q) || linkText.includes(q)
      );
    });
  }, [news, debouncedSearch]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title) return alert("Title is required");
    const makeId = (text) =>
      (text || "")
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now();

    const newItem = {
      id: itemId || makeId(title),
      title,
      category: category || "",
      image: image || "",
      gallery: gallery
        ? gallery
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      link: link || "",
      detail: detail ? [detail] : [],
    };
    try {
      await post("/news", newItem);
      setTitle("");
      setImage("");
      setGallery("");
      setItemId("");
      setCategory("");
      setLink("");
      setDetail("");
      fetchNews();
    } catch (err) {
      alert("Create failed: " + (err.message || err));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this news item?")) return;
    try {
      await remove("/news", id);
      fetchNews();
    } catch (err) {
      alert("Delete failed: " + (err.message || err));
    }
  };

  return (
    <div className="manage-container">
      <h1>Manage News</h1>
      <div className="manage-layout">
        <section className="form-section">
          <h2>Add News</h2>
          <form onSubmit={handleAdd} className="manage-form">
            <input
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              placeholder="ID (optional)"
            />
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
            />
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image URL"
            />
            <textarea
              value={gallery}
              onChange={(e) => setGallery(e.target.value)}
              placeholder="Gallery image URLs (one per line)"
            />
            <input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Link"
            />
            <textarea
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Detail text"
            />
            <div>
              <button type="submit" className="btn btn-primary">
                Add
              </button>
            </div>
          </form>
        </section>

        <section className="list-section">
          <h2>Existing News</h2>
          <div className="search-bar">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, detail or link"
            />
            {search && (
              <button onClick={() => setSearch("")} className="btn">
                Clear
              </button>
            )}
          </div>
          {loading && <div className="loading-message">Loading...</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !news.length && (
            <div className="no-items-message">No news items</div>
          )}
          {!loading && !!news.length && !filteredNews.length && (
            <div className="no-items-message">
              No results for "{debouncedSearch}"
            </div>
          )}

          <ul className="item-list">
            {filteredNews.map((n) => (
              <li key={n.id} className="item-card">
                <div className="item-details">
                  <strong>{n.title}</strong>
                  <div className="item-link">{n.link}</div>
                  {n.category && (
                    <div className="item-category">Category: {n.category}</div>
                  )}
                  {n.gallery && n.gallery.length > 0 && (
                    <div className="item-gallery">
                      {n.gallery.slice(0, 4).map((g, i) => (
                        <img
                          key={i}
                          src={g}
                          alt={`${n.title} gallery ${i + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="item-actions">
                  <button
                    onClick={() => handleDelete(n.id)}
                    className="btn btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ManageNews;