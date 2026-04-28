import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Users, GitBranch, Headphones, Brain, BarChart3, Workflow,
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Lead Management',
    description: 'Capture, score, and nurture leads with intelligent tracking. Never miss a potential customer again.',
    gradient: 'from-blue-500 to-cyan-400',
    shadow: 'shadow-blue-500/20',
  },
  {
    icon: GitBranch,
    title: 'Sales Pipeline',
    description: 'Visualize your entire sales process. Drag-and-drop deals through customizable pipeline stages.',
    gradient: 'from-violet-500 to-purple-400',
    shadow: 'shadow-violet-500/20',
  },
  {
    icon: Headphones,
    title: 'Support Tickets',
    description: 'Streamline customer support with automated ticket routing, SLA tracking, and resolution insights.',
    gradient: 'from-emerald-500 to-teal-400',
    shadow: 'shadow-emerald-500/20',
  },
  {
    icon: Brain,
    title: 'AI Insights',
    description: 'Get predictive analytics and smart recommendations powered by machine learning algorithms.',
    gradient: 'from-pink-500 to-rose-400',
    shadow: 'shadow-pink-500/20',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time dashboards with interactive charts. Track KPIs, revenue trends, and team performance.',
    gradient: 'from-amber-500 to-orange-400',
    shadow: 'shadow-amber-500/20',
  },
  {
    icon: Workflow,
    title: 'Automation',
    description: 'Automate repetitive tasks, follow-ups, and workflows. Save hours every week with smart triggers.',
    gradient: 'from-indigo-500 to-blue-400',
    shadow: 'shadow-indigo-500/20',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-4">
            ✨ Powerful Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              grow your business
            </span>
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Our comprehensive suite of tools helps you manage leads, close deals,
            and deliver exceptional customer experiences.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              id={`feature-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="group relative bg-white dark:bg-neutral-800/50 rounded-2xl p-8 border border-neutral-200/50 dark:border-neutral-700/50 hover:border-transparent transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-default"
            >
              {/* Hover Gradient Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-[1px] rounded-2xl bg-white dark:bg-neutral-800 group-hover:bg-neutral-50 dark:group-hover:bg-neutral-800/80 transition-colors duration-500" />

              <div className="relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg ${feature.shadow} group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="mt-6 flex items-center gap-2 text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-sm font-semibold">Learn more</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
