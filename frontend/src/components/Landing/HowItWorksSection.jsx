import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, MessageSquare, UserCheck, Headphones, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: Target,
    title: 'Generate Leads',
    description: 'Capture leads from multiple channels — web forms, email, social media, and more.',
    color: 'from-blue-500 to-cyan-400',
    shadow: 'shadow-blue-500/30',
  },
  {
    icon: MessageSquare,
    title: 'Track Interactions',
    description: 'Log every call, email, and meeting. Build a complete communication history.',
    color: 'from-violet-500 to-purple-400',
    shadow: 'shadow-violet-500/30',
  },
  {
    icon: UserCheck,
    title: 'Convert Clients',
    description: 'Move prospects through your pipeline with AI-powered conversion recommendations.',
    color: 'from-emerald-500 to-teal-400',
    shadow: 'shadow-emerald-500/30',
  },
  {
    icon: Headphones,
    title: 'Manage Support',
    description: 'Handle customer issues efficiently with smart ticket routing and SLA tracking.',
    color: 'from-amber-500 to-orange-400',
    shadow: 'shadow-amber-500/30',
  },
  {
    icon: TrendingUp,
    title: 'Grow Business',
    description: 'Leverage analytics and automation to scale your operations and maximize revenue.',
    color: 'from-pink-500 to-rose-400',
    shadow: 'shadow-pink-500/30',
  },
]

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-semibold mb-4">
            🚀 How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
            From lead to{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-primary-600 bg-clip-text text-transparent">
              loyal customer
            </span>{' '}
            in 5 steps
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Our streamlined process takes you from capturing new leads to growing
            long-term business relationships effortlessly.
          </p>
        </motion.div>

        {/* Steps */}
        <div ref={ref} className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-blue-400 via-purple-400 via-emerald-400 via-amber-400 to-pink-400 origin-left rounded-full"
              style={{ opacity: 0.3 }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 flex items-center justify-center z-10 group-hover:border-primary-400 transition-colors">
                  <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 group-hover:text-primary-500 transition-colors">
                    {index + 1}
                  </span>
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 mt-4 shadow-lg ${step.shadow} group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300`}>
                  <step.icon className="w-8 h-8 text-white" strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-[200px]">
                  {step.description}
                </p>

                {/* Arrow between steps - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-[4.5rem] -right-2 text-neutral-300 dark:text-neutral-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
