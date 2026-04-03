"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sparkles,
  Upload,
  X,
  Download,
  FolderHeart,
  ImageIcon,
  Wand2,
} from "lucide-react"

type GenerationStatus = "idle" | "generating" | "success"

interface UploadedImage {
  id: string
  file: File
  preview: string
}

const STYLE_OPTIONS = [
  { value: "photorealistic", label: "写实风格" },
  { value: "anime", label: "动漫风格" },
  { value: "digital-art", label: "数字艺术" },
  { value: "oil-painting", label: "油画风格" },
  { value: "watercolor", label: "水彩风格" },
  { value: "cyberpunk", label: "赛博朋克" },
  { value: "fantasy", label: "奇幻风格" },
  { value: "minimalist", label: "极简主义" },
]

export default function WorkbenchPage() {
  const [prompt, setPrompt] = useState("")
  const [style, setStyle] = useState("photorealistic")
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [status, setStatus] = useState<GenerationStatus>("idle")
  const [remainingTime, setRemainingTime] = useState(0)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files) return
    
    const newImages: UploadedImage[] = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
    }))
    
    setUploadedImages((prev) => [...prev, ...newImages])
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }, [handleFileSelect])

  const removeImage = useCallback((id: string) => {
    setUploadedImages((prev) => {
      const image = prev.find((img) => img.id === id)
      if (image) {
        URL.revokeObjectURL(image.preview)
      }
      return prev.filter((img) => img.id !== id)
    })
  }, [])

  const handleGenerate = useCallback(() => {
    if (!prompt.trim()) return
    
    setStatus("generating")
    setRemainingTime(15)
    
    // Simulate generation progress
    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setStatus("success")
          // Use one of the gallery images as the generated result
          setGeneratedImage("/gallery/cyberpunk-city.jpg")
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [prompt])

  const handleDownload = useCallback(() => {
    if (!generatedImage) return
    const link = document.createElement("a")
    link.href = generatedImage
    link.download = "generated-image.jpg"
    link.click()
  }, [generatedImage])

  const handleSaveToGallery = useCallback(() => {
    // Simulate saving to gallery
    alert("图像已保存到图库！")
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)]">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">PixelAlchemy</span>
          </Link>
          <span className="text-sm text-muted-foreground">创作工作台</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Left Control Panel */}
        <aside className="w-80 shrink-0 border-r border-border/40 bg-card/50 p-4">
          <div className="flex h-full flex-col gap-6">
            {/* Prompt Input */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="prompt" className="text-foreground">
                提示词
              </Label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="描述你想要生成的图像，例如：一只穿着宇航服的猫咪在月球上漫步，背景是星空和地球..."
                className="min-h-32 w-full resize-y rounded-lg border border-input bg-background/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>

            {/* Image Upload Area */}
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">参考图片（可选）</Label>
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 transition-colors ${
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/50 hover:bg-muted/30"
                }`}
              >
                <Upload className="h-8 w-8 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-sm text-foreground">拖拽或点击上传</p>
                  <p className="text-xs text-muted-foreground">支持多图融合</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleFileSelect(e.target.files)}
                  className="hidden"
                />
              </div>

              {/* Uploaded Images Thumbnails */}
              {uploadedImages.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {uploadedImages.map((image) => (
                    <div
                      key={image.id}
                      className="group relative h-16 w-16 overflow-hidden rounded-md"
                    >
                      <Image
                        src={image.preview}
                        alt="Uploaded preview"
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => removeImage(image.id)}
                        className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Style Selection */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="style" className="text-foreground">
                生成风格
              </Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger className="w-full bg-background/50">
                  <SelectValue placeholder="选择风格" />
                </SelectTrigger>
                <SelectContent>
                  {STYLE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || status === "generating"}
              className="h-12 w-full bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {status === "generating" ? (
                <>
                  <Spinner className="mr-2 h-5 w-5" />
                  生成中...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  生成图像
                </>
              )}
            </Button>
          </div>
        </aside>

        {/* Right Display Area */}
        <main className="flex flex-1 items-center justify-center p-8">
          {status === "idle" && (
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-muted/50">
                <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground">
                  准备好创作了吗？
                </h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  在左侧输入你的创意描述，选择喜欢的风格，然后点击生成按钮，见证魔法发生
                </p>
              </div>
            </div>
          )}

          {status === "generating" && (
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="relative flex h-32 w-32 items-center justify-center">
                <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                <div className="absolute inset-2 animate-pulse rounded-full bg-primary/30" />
                <Spinner className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground">
                  AI 正在创作中...
                </h3>
                <p className="mt-2 text-2xl font-bold text-primary">
                  预计剩余 {remainingTime} 秒
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  请稍候，您的创意正在被炼化成视觉黄金
                </p>
              </div>
            </div>
          )}

          {status === "success" && generatedImage && (
            <div className="flex flex-col items-center gap-6">
              <div className="relative aspect-square w-full max-w-xl overflow-hidden rounded-2xl border border-border/40 shadow-2xl">
                <Image
                  src={generatedImage}
                  alt="Generated image"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={handleDownload}
                  variant="outline"
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  下载图像
                </Button>
                <Button
                  onClick={handleSaveToGallery}
                  className="gap-2 bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] text-white hover:opacity-90"
                >
                  <FolderHeart className="h-4 w-4" />
                  保存到图库
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
