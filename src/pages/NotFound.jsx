import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-7xl font-bold">404</h1>

      <p className="mt-4">Page not found.</p>

      <Link to="/" className="mt-6 bg-black text-white px-6 py-3 rounded-lg">
        Go Home
      </Link>
    </div>
  );
}
