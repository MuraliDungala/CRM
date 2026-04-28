import { motion } from 'framer-motion'
import { CheckCircle, Globe2, Building2, Rocket } from 'lucide-react'

const benefits = [
  { icon: CheckCircle, text: 'Centralized customer data management' },
  { icon: CheckCircle, text: 'AI-powered lead scoring & predictions' },
  { icon: CheckCircle, text: 'Automated workflows & notifications' },
  { icon: CheckCircle, text: 'Real-time analytics & reporting' },
  { icon: CheckCircle, text: 'Multi-channel support integration' },
  { icon: CheckCircle, text: 'Scalable for growing teams' },
]

const audiences = [
  { icon: Building2, label: 'IT Companies', desc: 'Manage complex client relationships' },
  { icon: Rocket, label: 'Startups', desc: 'Scale your sales operations fast' },
  { icon: Globe2, label: 'Agencies', desc: 'Handle multiple client accounts' },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-white dark:bg-neutral-800/30 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-secondary-500/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-100 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 text-sm font-semibold mb-6">
              🏢 About Our Platform
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-6">
              Built for{' '}
              <span className="bg-gradient-to-r from-secondary-600 to-primary-600 bg-clip-text text-transparent">
                modern teams
              </span>{' '}
              who want results
            </h2>

            <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-8">
              Our CRM system is a comprehensive platform designed for IT companies
              and modern businesses. From lead capture to customer retention, we
              provide every tool you need to build lasting relationships and drive
              revenue growth.
            </p>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit.text} className="flex items-start gap-3 group">
                  <benefit.icon className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-neutral-600 dark:text-neutral-300 text-sm font-medium">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Who Can Use */}
            <div className="flex flex-wrap gap-3">
              {audiences.map((aud) => (
                <div
                  key={aud.label}
                  className="flex items-center gap-3 px-5 py-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-300"
                >
                  <aud.icon className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-sm font-bold text-neutral-900 dark:text-white">{aud.label}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{aud.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute -inset-6 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-3xl blur-2xl" />

              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-8 border border-white/10 shadow-2xl overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary-500/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative space-y-6">
                  {/* Stat Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Client Retention', value: '94%', icon: '🎯' },
                      { label: 'Response Time', value: '<2hrs', icon: '⚡' },
                      { label: 'Active Clients', value: '12.5K', icon: '👥' },
                      { label: 'Satisfaction', value: '4.9/5', icon: '⭐' },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-primary-500/30 transition-colors duration-300">
                        <span className="text-2xl">{stat.icon}</span>
                        <p className="text-white font-bold text-2xl mt-2">{stat.value}</p>
                        <p className="text-neutral-400 text-sm">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Activity Feed */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-neutral-300 text-sm font-semibold mb-3">Recent Activity</p>
                    <div className="space-y-3">
                      {[
                        { text: 'New lead assigned to Sarah', time: '2m ago', dot: 'bg-emerald-400' },
                        { text: 'Deal moved to proposal stage', time: '15m ago', dot: 'bg-primary-400' },
                        { text: 'Support ticket resolved', time: '1h ago', dot: 'bg-amber-400' },
                      ].map((item) => (
                        <div key={item.text} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${item.dot}`} />
                          <p className="text-neutral-300 text-sm flex-1">{item.text}</p>
                          <span className="text-neutral-500 text-xs">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
