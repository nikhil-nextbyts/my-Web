import "./App.css";
import { Routes, Route } from "react-router-dom";

import { Navbar, Footer } from "./components/exportComponents";
import {
  Home,
  About,
  NotFound,
  Dashboard,
  ProjectPage,
  GuestBook,
  ProjectDetail,
  Contact
} from "./pages/exportPages";

function App() {
  return (
    <>
      <div className="flex flex-col place-items-center bg-background min-h-dvh text-text">
        <Navbar />

        <main className="flex-1 w-full max-w-6xl mx-auto px-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/guest" element={<GuestBook />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
