import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[oklch(0.65_0.28_310)] opacity-10 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-80 w-80 rounded-full bg-[oklch(0.70_0.25_340)] opacity-10 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 h-72 w-72 rounded-full bg-[oklch(0.60_0.20_280)] opacity-8 blur-[80px]" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        {/* Badge */}
        <div className="mb-8 flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-2 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-[oklch(0.70_0.25_340)]" />
          <span className="text-sm font-medium text-muted-foreground">
            AI驱动的下一代图像生成
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 max-w-4xl text-center text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          将你的想象力，
          <br />
          <span className="bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] bg-clip-text text-transparent">
            炼成视觉黄金
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mb-10 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground sm:text-xl text-pretty">
          PixelAlchemy是最先进的AI图像生成平台，让创意无限绽放。
          只需输入文字描述，即刻生成令人惊艳的高质量图像。
        </p>

        {/* CTA Button */}
        <Button 
          size="lg" 
          className="group h-14 gap-2 bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] px-8 text-lg font-semibold text-white transition-all hover:opacity-90 hover:shadow-[0_0_40px_rgba(200,100,250,0.3)]"
        >
          开始免费创作
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground">已有超过 100,000+ 创作者使用</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="h-5 w-5 fill-[oklch(0.70_0.25_340)]"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-2 text-sm font-medium text-foreground">4.9/5</span>
            <span className="text-sm text-muted-foreground">来自 2,500+ 评价</span>
          </div>
        </div>
      </div>
    </section>
  )
}
