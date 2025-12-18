import { useEffect, useState } from "react";
import { get } from "../services/apiService";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [newsCount, setNewsCount] = useState(0);
  const [eventsCount, setEventsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsData, eventsData] = await Promise.all([
          get("/news"),
          get("/events"),
        ]);
        setNewsCount(newsData.length);
        setEventsCount(eventsData.length);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-content">
      <h1>Dashboard</h1>
      <p>Welcome to the admin panel</p>

      {loading ? (
        <p>Loading stats...</p>
      ) : (
        <div className="stats-container">
          <div className="stat-card">
            <h2>Total News</h2>
            <p className="stat-count">{newsCount}</p>
          </div>
          <div className="stat-card">
            <h2>Total Events</h2>
            <p className="stat-count">{eventsCount}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
