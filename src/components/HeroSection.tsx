const HeroSection = () => {
  return (
    <section
      className="relative min-h-200 flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/src/assets/images/cover.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Explore Sri Lanka Through Real Travel Stories
        </h1>

        <p className="mt-6 text-lg text-gray-200">
          Share your travel experiences, help others plan better trips, and
          discover hidden places through real stories from real travelers.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
            Write a Travel Story
          </button>

          <button className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition">
            Explore Blogs
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
