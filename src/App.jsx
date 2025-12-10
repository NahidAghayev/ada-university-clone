import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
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

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route
            path="/about/ada-university"
            element={<AdaUniversity />}
          ></Route>
          <Route
            path="/about/italy-azerbaijan-university"
            element={<ItalyAzerbaijanUnviersity />}
          ></Route>
          <Route path="/events" element={<Events />}></Route>
          <Route path="/events/:id" element={<EventDetail />}></Route>
          <Route path="/news" element={<News />}></Route>
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/schools/site" element={<SchoolSITE />}></Route>
          <Route path="/schools/sb" element={<SchoolSB />}></Route>
          <Route
            path="/programs/undergraduate"
            element={<Undergraduate />}
          ></Route>
          <Route path="/programs/graduate" element={<Graduate />}></Route>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
