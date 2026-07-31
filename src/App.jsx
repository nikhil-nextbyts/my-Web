import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <>
      <div className="flex flex-col place-items-center bg-background min-h-dvh text-text">
        <Navbar />

        <main className="flex-1 w-full max-w-6xl mx-auto px-6">
          <Home />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
  