import { Wand2, Users, Palette } from "lucide-react"

const features = [
  {
    icon: Wand2,
    title: "无限创意文生图",
    description:
      "只需输入文字描述，AI即刻将你的想法转化为精美图像。支持多种艺术风格，从写实到抽象，应有尽有。",
  },
  {
    icon: Users,
    title: "惊人的角色一致性",
    description:
      "独创角色记忆技术，确保同一角色在不同场景中保持高度一致。非常适合创作漫画、故事板或品牌形象。",
  },
  {
    icon: Palette,
    title: "一键智能风格迁移",
    description:
      "上传任意参考图片，AI自动分析并提取风格特征，一键应用到你的创作中。让专业级风格触手可及。",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[oklch(0.65_0.28_310)] opacity-5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[oklch(0.70_0.25_340)] opacity-5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            强大功能，释放无限创意
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            PixelAlchemy配备业界领先的AI技术，让每一位创作者都能轻松实现专业级创作
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-[oklch(0.65_0.28_310)]/50 hover:bg-card/80 hover:shadow-[0_0_40px_rgba(200,100,250,0.08)]"
            >
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] shadow-lg shadow-[oklch(0.65_0.28_310)]/20">
                <feature.icon className="h-7 w-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>

              {/* Hover Effect Line */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 scale-x-0 rounded-full bg-gradient-to-r from-[oklch(0.65_0.28_310)] to-[oklch(0.70_0.25_340)] transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
