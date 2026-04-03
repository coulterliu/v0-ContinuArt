"use client"

import { useState } from "react"
import Image from "next/image"

const galleryImages = [
  {
    src: "/gallery/cyberpunk-city.jpg",
    alt: "赛博朋克城市夜景",
    height: "tall",
  },
  {
    src: "/gallery/fantasy-portrait.jpg",
    alt: "奇幻风格人物肖像",
    height: "medium",
  },
  {
    src: "/gallery/abstract-art.jpg",
    alt: "抽象艺术作品",
    height: "short",
  },
  {
    src: "/gallery/nature-landscape.jpg",
    alt: "超现实自然风景",
    height: "medium",
  },
  {
    src: "/gallery/anime-character.jpg",
    alt: "动漫风格角色设计",
    height: "tall",
  },
  {
    src: "/gallery/sci-fi-robot.jpg",
    alt: "科幻机器人概念图",
    height: "short",
  },
  {
    src: "/gallery/watercolor-flowers.jpg",
    alt: "水彩花卉插画",
    height: "medium",
  },
  {
    src: "/gallery/surreal-dream.jpg",
    alt: "超现实主义梦境",
    height: "tall",
  },
]

const heightClasses = {
  short: "h-48 sm:h-56",
  medium: "h-64 sm:h-72",
  tall: "h-80 sm:h-96",
}

export function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[oklch(0.65_0.28_310)] opacity-5 blur-[120px]" />
        <div className="absolute right-1/3 bottom-1/4 h-80 w-80 rounded-full bg-[oklch(0.70_0.25_340)] opacity-5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            由AI创作的精彩作品
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            探索PixelAlchemy用户创作的惊艳图像，见证AI艺术的无限可能
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-xl ${heightClasses[image.height as keyof typeof heightClasses]}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.65_0.28_310)]/20 to-[oklch(0.70_0.25_340)]/20">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-opacity duration-300 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Caption */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                  hoveredIndex === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <p className="text-sm font-medium text-foreground">
                  {image.alt}
                </p>
              </div>

              {/* Hover Border Effect */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-xl border-2 transition-opacity duration-300 ${
                  hoveredIndex === index
                    ? "border-[oklch(0.65_0.28_310)] opacity-100"
                    : "border-transparent opacity-0"
                }`}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            想要创作属于你的独特作品？
            <a
              href="#"
              className="ml-2 font-medium text-[oklch(0.70_0.25_340)] underline-offset-4 transition-colors hover:underline"
            >
              立即开始创作
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
