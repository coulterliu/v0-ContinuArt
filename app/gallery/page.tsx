"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Upload, Download, Trash2, Plus } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  title: string
  createdAt: string
}

// Mock gallery data using existing images
const INITIAL_GALLERY: GalleryImage[] = [
  {
    id: "1",
    src: "/gallery/cyberpunk-city.jpg",
    title: "赛博朋克城市",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    src: "/gallery/fantasy-portrait.jpg",
    title: "精灵女王肖像",
    createdAt: "2024-01-14",
  },
  {
    id: "3",
    src: "/gallery/abstract-art.jpg",
    title: "流动抽象艺术",
    createdAt: "2024-01-13",
  },
  {
    id: "4",
    src: "/gallery/nature-landscape.jpg",
    title: "梦幻浮岛",
    createdAt: "2024-01-12",
  },
  {
    id: "5",
    src: "/gallery/anime-character.jpg",
    title: "赛博少女",
    createdAt: "2024-01-11",
  },
  {
    id: "6",
    src: "/gallery/sci-fi-robot.jpg",
    title: "未来机器人",
    createdAt: "2024-01-10",
  },
  {
    id: "7",
    src: "/gallery/watercolor-flowers.jpg",
    title: "水彩花卉",
    createdAt: "2024-01-09",
  },
  {
    id: "8",
    src: "/gallery/surreal-dream.jpg",
    title: "超现实梦境",
    createdAt: "2024-01-08",
  },
]

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>(INITIAL_GALLERY)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = useCallback((files: FileList | null) => {
    if (!files) return

    const newImages: GalleryImage[] = Array.from(files).map((file, index) => ({
      id: crypto.randomUUID(),
      src: URL.createObjectURL(file),
      title: file.name.replace(/\.[^/.]+$/, ""),
      createdAt: new Date().toISOString().split("T")[0],
    }))

    setImages((prev) => [...newImages, ...prev])
  }, [])

  const handleDownload = useCallback((image: GalleryImage) => {
    const link = document.createElement("a")
    link.href = image.src
    link.download = `${image.title}.jpg`
    link.click()
  }, [])

  const handleDelete = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)]">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">PixelAlchemy</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              href="/workbench"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              工作台
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">
              我的创作
            </h1>
            <p className="mt-1 text-muted-foreground">
              共 {images.length} 件作品
            </p>
          </div>
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="gap-2 bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            上传新作品
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleUpload(e.target.files)}
            className="hidden"
          />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((image) => (
            <Card
              key={image.id}
              className="group relative overflow-hidden border border-border/60 p-0 shadow-md transition-shadow hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative aspect-square">
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-center gap-3 p-4">
                    <button
                      onClick={() => handleDownload(image)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                      aria-label="下载图片"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-destructive/80"
                      aria-label="删除图片"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-3">
                <h3 className="truncate text-sm font-medium text-foreground">
                  {image.title}
                </h3>
                <p className="text-xs text-muted-foreground">{image.createdAt}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {images.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-muted/50">
              <Upload className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <h3 className="text-lg font-medium text-foreground">
              还没有作品
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              点击上方的"上传新作品"按钮添加你的第一件创作
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
