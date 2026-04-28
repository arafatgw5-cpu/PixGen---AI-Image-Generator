import Image from "next/image";
import Link from "next/link";
import React from "react";

const PhotoCard = ({ item }) => {
    return (
        <div className="group rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition">

            {/* Image */}
            <div className="relative w-full h-56 overflow-hidden">
                <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw,
         (max-width: 1024px) 50vw,
         (max-width: 1280px) 33vw,
         25vw"
                    className="object-cover group-hover:scale-105 transition duration-300"
                />

                {/* 🔥 Hover Button */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <Link href={`/photo/${item.id}`}>
                        <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition">
                            👁️ View
                        </button>
                    </Link>
                </div>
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

                {/* 🔥 Bottom Button */}
                <Link href={`/photo/${item.id}`}>
                    <button className="w-full mt-3 border border-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default PhotoCard;