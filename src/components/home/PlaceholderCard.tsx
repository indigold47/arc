import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { BookOpen, Sparkles, Heart, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface PlaceholderFeature {
  icon: LucideIcon
  title: string
  teaser: string
}

const PLACEHOLDER_FEATURES: PlaceholderFeature[] = [
  {
    icon: BookOpen,
    title: "Today's Goddess Wisdom",
    teaser: 'Wisdom awaits...',
  },
  {
    icon: Sparkles,
    title: 'Daily Challenge',
    teaser: 'Your challenge is brewing...',
  },
  {
    icon: Heart,
    title: 'Mood Check-in',
    teaser: 'How are you feeling?',
  },
]

export function PlaceholderCards() {
  return (
    <div className="space-y-3">
      {PLACEHOLDER_FEATURES.map((feature, i) => (
        <PlaceholderCard key={feature.title} feature={feature} delay={i * 0.1} />
      ))}
    </div>
  )
}

function PlaceholderCard({ feature, delay }: { feature: PlaceholderFeature; delay: number }) {
  const [shimmer, setShimmer] = useState(false)

  function handleTap() {
    setShimmer(true)
    setTimeout(() => setShimmer(false), 600)
    toast('Coming in Phase 2 ✨', {
      duration: 2000,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 + delay }}
      whileTap={{ scale: 1.02 }}
    >
      <Card
        className="relative cursor-pointer overflow-hidden opacity-85 transition-opacity hover:opacity-95"
        onClick={handleTap}
      >
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-stone-100 p-2.5 text-stone-400">
            <feature.icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-stone-700">{feature.title}</p>
            <p className="text-sm text-stone-400">{feature.teaser}</p>
          </div>
        </div>

        {/* Shimmer overlay */}
        {shimmer && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        )}
      </Card>
    </motion.div>
  )
}
