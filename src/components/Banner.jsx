"use client";

import Link from "next/link";
import { Button } from "@heroui/react";

const Banner = () => {
  return (
    <section className="relative w-full h-[75vh] rounded-2xl overflow-hidden shadow-2xl">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/8a/fe/83/8afe83b98f339de4c1dd34fde26a86d0.jpg')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

      {/* Blur Glow Effect */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-500/30 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/30 blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-7xl mx-auto px-6 text-white">

          {/* Badge */}
          <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-white/10 backdrop-blur border border-white/20">
            🚀 AI Image Generator
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl mb-5">
            Turn Your Ideas Into{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Stunning AI Art
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-200 max-w-xl mb-8">
            Create beautiful, high-quality images from simple text prompts in seconds.
            Fast, creative, and limitless possibilities.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link href="#">
              <Button className="px-6 py-3 text-base font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-xl shadow-lg hover:scale-105 transition">
                Generate Now ✨
              </Button>
            </Link>

            <Link href="/pricing">
              <Button
                variant="bordered"
                className="px-6 py-3 text-base border-white/40 text-white backdrop-blur hover:bg-white/10 rounded-xl"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;