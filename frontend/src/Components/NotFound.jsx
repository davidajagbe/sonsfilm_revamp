import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-[#4d6041]">404</h1>
        <h2 className="text-3xl font-semibold text-[#4d6041] mt-4">Page Not Found</h2>
        <p className="text-lg text-[#4d6041] mt-2">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block bg-white text-[#4d6041] px-6 py-3 rounded-lg text-lg font-medium hover:bg-[#4d6041] hover:text-white transition"
        >
          Go Back Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
