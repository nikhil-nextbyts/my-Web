import "../App.css";

import { Routes, Route } from "react-router-dom";
import  Navbar  from "@shared/components/Navbar.jsx";
import Footer from "@/shared/components/Footer";

import Home from "@features/home/Home";
import About from "@/features/about/About";
import { Dashboard } from "@/features/dashboard/Dashboard";
import ProjectPage from "@/features/projects/ProjectPage";
import ProjectDetail from "@/features/projects/ProjectDetail";
import GuestBook from "@/features/guestbook/GuestBook";
import Contact from "@/features/contact/Contact";
import NotFound from "@/features/not-found/NotFound";
import Callback from "@/shared/context/Callback";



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
            <Route path="/callback" element={<Callback />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
