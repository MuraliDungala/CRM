import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'VP of Sales, TechNova Inc.',
    feedback:
      'This CRM transformed how we manage our sales pipeline. The AI insights alone helped us increase conversions by 35% in just three months. Absolutely game-changing.',
    rating: 5,
    initials: 'SM',
    gradient: 'from-pink-500 to-rose-400',
  },
  {
    name: 'James Rodriguez',
    role: 'CEO, CloudScale Solutions',
    feedback:
      'We evaluated dozens of CRM platforms before choosing this one. The automation features save our team 20+ hours per week. The ROI was immediate and substantial.',
    rating: 5,
    initials: 'JR',
    gradient: 'from-primary-500 to-cyan-400',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Operations, DataVerse',
    feedback:
      'The support ticket management is phenomenal. Our customer satisfaction scores jumped from 78% to 96%. The analytics dashboard gives us insights we never had before.',
    rating: 5,
    initials: 'PS',
    gradient: 'from-emerald-500 to-teal-400',
  },
  {
    name: 'Michael Chen',
    role: 'Founder, StartupLab',
    feedback:
      'As a growing startup, we needed a CRM that could scale with us. This platform is intuitive, powerful, and the AI recommendations are surprisingly accurate.',
    rating: 5,
    initials: 'MC',
    gradient: 'from-violet-500 to-purple-400',
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoPlay])

  const prev = () => {
    setAutoPlay(false)
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }
  const next = () => {
    setAutoPlay(false)
    setCurrent((c) => (c + 1) % testimonials.length)
  }

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-white dark:bg-neutral-800/30 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-semibold mb-4">
            💬 Customer Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              thousands
            </span>{' '}
            of businesses
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            See what our customers have to say about transforming their business operations.
          </p>
        </motion.div>

        {/* Testimonial Cards - Desktop Grid */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl p-6 border border-neutral-200/50 dark:border-neutral-700/50 hover:border-primary-300 dark:hover:border-primary-600 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary-200 dark:text-primary-800 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Feedback */}
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-6">
                "{t.feedback}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Carousel - Mobile */}
        <div className="lg:hidden">
          <div className="relative">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl p-8 border border-neutral-200/50 dark:border-neutral-700/50"
            >
              <Quote className="w-10 h-10 text-primary-200 dark:text-primary-800 mb-4" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8 text-lg">
                "{testimonials[current].feedback}"
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-bold shadow-md`}>
                  {testimonials[current].initials}
                </div>
                <div>
                  <p className="font-bold text-neutral-900 dark:text-white">{testimonials[current].name}</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-neutral-600 dark:text-neutral-300 hover:text-primary-600 transition-all"
                id="testimonial-prev-btn"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setAutoPlay(false); setCurrent(i) }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === current
                        ? 'bg-primary-500 w-8'
                        : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-primary-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-neutral-600 dark:text-neutral-300 hover:text-primary-600 transition-all"
                id="testimonial-next-btn"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
