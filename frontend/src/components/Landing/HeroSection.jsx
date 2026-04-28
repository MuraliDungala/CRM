import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Shield } from 'lucide-react'

const floatingStats = [
  { icon: TrendingUp, label: 'Revenue Growth', value: '+147%', color: 'from-emerald-400 to-emerald-600' },
  { icon: Users, label: 'Active Users', value: '12.5K', color: 'from-primary-400 to-primary-600' },
  { icon: Shield, label: 'Uptime', value: '99.9%', color: 'from-secondary-400 to-secondary-600' },
]

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-primary-950 to-secondary-950" />

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                Next-Gen CRM Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
            >
              AI-Powered CRM for{' '}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-pink-400 bg-clip-text text-transparent">
                  Smart Business
                </span>
              </span>{' '}
              Growth
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Transform your customer relationships with intelligent automation, 
              predictive analytics, and seamless pipeline management. Close deals 
              faster and grow smarter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => navigate('/login')}
                id="hero-get-started-btn"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  const el = document.querySelector('#about')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                id="hero-learn-more-btn"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white/90 rounded-2xl border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all duration-300"
              >
                <Play className="w-5 h-5 text-primary-400" />
                Learn More
              </button>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-12 flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[
                  'bg-gradient-to-br from-pink-400 to-rose-500',
                  'bg-gradient-to-br from-blue-400 to-primary-500',
                  'bg-gradient-to-br from-emerald-400 to-green-500',
                  'bg-gradient-to-br from-amber-400 to-orange-500',
                ].map((bg, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full ${bg} border-2 border-neutral-900 flex items-center justify-center text-white text-xs font-bold`}>
                    {['MK', 'SR', 'AL', 'JP'][i]}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="text-white font-semibold">2,500+</span>
                <span className="text-neutral-400"> businesses trust us</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -5 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Main Dashboard Card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-neutral-800/50 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-neutral-400 text-sm">CRM Dashboard</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 rounded-md bg-primary-500/20 text-primary-300 text-xs font-medium">Live</div>
                  </div>
                </div>

                {/* Mini Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: 'Total Leads', value: '2,847', change: '+12.5%', color: 'text-emerald-400' },
                    { label: 'Conversions', value: '423', change: '+8.2%', color: 'text-emerald-400' },
                    { label: 'Revenue', value: '$1.2M', change: '+23.1%', color: 'text-emerald-400' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-neutral-700/30 rounded-xl p-3">
                      <p className="text-neutral-400 text-xs mb-1">{stat.label}</p>
                      <p className="text-white font-bold text-lg">{stat.value}</p>
                      <p className={`text-xs ${stat.color} font-medium`}>{stat.change}</p>
                    </div>
                  ))}
                </div>

                {/* Mini Chart */}
                <div className="bg-neutral-700/20 rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-neutral-300 text-sm font-medium">Revenue Trend</span>
                    <span className="text-xs text-neutral-500">Last 7 days</span>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {[35, 55, 40, 70, 60, 85, 75].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                        className="flex-1 rounded-lg bg-gradient-to-t from-primary-600 to-secondary-500"
                      />
                    ))}
                  </div>
                </div>

                {/* Pipeline Preview */}
                <div className="grid grid-cols-4 gap-2">
                  {['New', 'Qualified', 'Proposal', 'Won'].map((stage, i) => (
                    <div key={stage} className="text-center">
                      <div className={`h-1.5 rounded-full mb-2 ${
                        i === 3 ? 'bg-emerald-500' : 'bg-gradient-to-r from-primary-500 to-secondary-500'
                      }`} style={{ opacity: 0.4 + i * 0.2 }} />
                      <p className="text-neutral-400 text-xs">{stage}</p>
                      <p className="text-white text-sm font-semibold">{[142, 89, 34, 12][i]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Stat Cards */}
            {floatingStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + i * 0.2 }}
                className={`absolute ${
                  i === 0 ? '-top-6 -left-8' : i === 1 ? '-bottom-4 -left-12' : 'top-1/3 -right-10'
                } bg-neutral-800/80 backdrop-blur-xl rounded-xl border border-white/10 p-3 shadow-xl`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{stat.value}</p>
                    <p className="text-neutral-400 text-xs">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-50 dark:from-neutral-900 to-transparent" />
    </section>
  )
}
