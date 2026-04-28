import Image from "next/image";
import PhotoCard from "./PhotoCard";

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
         <PhotoCard key={item.id} item ={item}/>
        ))}
      </div>
    </section>
  );
};

export default TopGenaretion;