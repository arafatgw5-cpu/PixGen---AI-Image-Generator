import Image from "next/image";

const TopGenaretion = async () => {
  const res = await fetch(
    "https://pix-gen-ai-image-generator.vercel.app/data.json",
    {
      cache: "no-store", // always fresh data
    }
  );

  const data = await res.json();

  // top 6 items (likes বেশি যেগুলো)
  const topItems = data
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Title */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          🔥 Top Generations
        </h2>
        <p className="text-gray-500 mt-2">
          Most popular AI artworks this week
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {topItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="relative w-full h-56 overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-gray-900 line-clamp-1">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 line-clamp-2">
                {item.prompt}
              </p>

              {/* Meta */}
              <div className="flex items-center justify-between text-xs text-gray-400 pt-2">
                <span>❤️ {item.likes}</span>
                <span>⬇️ {item.downloads}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopGenaretion;