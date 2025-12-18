import React, { useEffect, useState, useMemo } from "react";
import { get, post, remove } from "../services/apiService";
import "../styles/Manage.css";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [itemId, setItemId] = useState("");
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [link, setLink] = useState("");
  const [detail, setDetail] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [openTo, setOpenTo] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await get("/events");
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  const filteredEvents = useMemo(() => {
    if (!debouncedSearch) return events;
    const q = debouncedSearch.toLowerCase();
    return events.filter((e) => {
      const t = (e.title || "").toLowerCase();
      const detailText = Array.isArray(e.detail?.text)
        ? e.detail.text.join(" ").toLowerCase()
        : (e.detail?.text || "").toLowerCase();
      const linkText = (e.link || "").toLowerCase();
      const cat = (e.detail?.info?.category || "").toLowerCase();
      return (
        t.includes(q) ||
        detailText.includes(q) ||
        linkText.includes(q) ||
        cat.includes(q)
      );
    });
  }, [events, debouncedSearch]);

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
      link: link || "",
      image: image || "",
      detail: {
        text: detail ? [detail] : [],
        info: {
          category: category || "",
          date: date || "",
          time: time || "",
          openTo: openTo || null,
        },
      },
    };

    try {
      await post("/events", newItem);
      setItemId("");
      setTitle("");
      setImage("");
      setLink("");
      setDetail("");
      setCategory("");
      setDate("");
      setTime("");
      setOpenTo("");
      fetchEvents();
    } catch (err) {
      alert("Create failed: " + (err.message || err));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
      await remove("/events", id);
      fetchEvents();
    } catch (err) {
      alert("Delete failed: " + (err.message || err));
    }
  };

  return (
    <div className="manage-container">
      <h1>Manage Events</h1>
      <div className="manage-layout">
        <section className="form-section">
          <h2>Add Event</h2>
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
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Date (e.g. 21.06.2025)"
            />
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Time (e.g. 14:00)"
            />
            <input
              value={openTo}
              onChange={(e) => setOpenTo(e.target.value)}
              placeholder="Open to (Public/Private)"
            />
            <div>
              <button type="submit" className="btn btn-primary">
                Add
              </button>
            </div>
          </form>
        </section>

        <section className="list-section">
          <h2>Existing Events</h2>
          <div className="search-bar">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, detail, link or category"
            />
            {search && (
              <button onClick={() => setSearch("")} className="btn">
                Clear
              </button>
            )}
          </div>
          {loading && <div className="loading-message">Loading...</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !events.length && (
            <div className="no-items-message">No events</div>
          )}
          {!loading && !!events.length && !filteredEvents.length && (
            <div className="no-items-message">
              No results for "{debouncedSearch}"
            </div>
          )}

          <ul className="item-list">
            {filteredEvents.map((ev) => (
              <li key={ev.id} className="item-card">
                <div className="item-details">
                  <strong>{ev.title}</strong>
                  <div className="item-link">{ev.link}</div>
                  {ev.detail?.info?.category && (
                    <div className="item-category">
                      Category: {ev.detail.info.category}
                    </div>
                  )}
                </div>
                <div className="item-actions">
                  <button
                    onClick={() => handleDelete(ev.id)}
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

export default ManageEvents;