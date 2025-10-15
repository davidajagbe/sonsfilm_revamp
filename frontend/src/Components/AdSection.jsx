const AdSection = () => {
  return (
    <section className="py-20 px-5 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4d6041] mb-6">
          Advertisement
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Showcase your brand, product, or services here. Partner with Stars of
          Nigeria Films Entertainment Ltd to reach a wide and diverse audience.
        </p>

        {/* Example: Call-to-action banner */}
        <div className="bg-[#f5ffe9] text-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="text-2xl font-semibold text-gray-600">
            Place Your Ads with Us Today 🚀
          </h3>
          <a
            href="/contact"
            className="bg-[#4d6041] text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-[#37462e] transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default AdSection;
