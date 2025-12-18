import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import AdaUniversity from "./pages/About/AdaUniversity";
import ItalyAzerbaijanUnviersity from "./pages/About/ItalyAzerbaijanUniversity";
import Events from "./pages/Events/Events";
import EventDetail from "./pages/Events/EventDetail";
import News from "./pages/News/News";
import NewsDetail from "./pages/News/NewsDetail";
import SchoolSITE from "./pages/Schools/SchoolsSITE";
import SchoolSB from "./pages/Schools/SchoolsSB";
import Footer from "./components/Footer";
import Undergraduate from "./pages//Programs/Undergraduate";
import Graduate from "./pages/Programs/Graduate";
import Header from "./components/Header";

// Admin imports
import AdminLogin from "./admin/pages/Login";
import AdminLayout from "./admin/pages/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import ManageNews from "./admin/pages/ManageNews";
import ManageEvents from "./admin/pages/ManageEvents";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import { AuthProvider } from "./admin/contexts/AuthContext";

function App() {
  const location = useLocation();

  // Check if current route is an admin route
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <div className="App">
        {/* Show Header only for non-admin routes */}
        {!isAdminRoute && <Header />}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about/ada-university" element={<AdaUniversity />} />
          <Route
            path="/about/italy-azerbaijan-university"
            element={<ItalyAzerbaijanUnviersity />}
          />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/schools/site" element={<SchoolSITE />} />
          <Route path="/schools/sb" element={<SchoolSB />} />
          <Route path="/programs/undergraduate" element={<Undergraduate />} />
          <Route path="/programs/graduate" element={<Graduate />} />

          {/* Admin Login (Public) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="news" element={<ManageNews />} />
            <Route path="events" element={<ManageEvents />} />
          </Route>
        </Routes>

        {/* Show Footer only for non-admin routes */}
        {!isAdminRoute && <Footer />}
      </div>
    </AuthProvider>
  );
}

export default App;
