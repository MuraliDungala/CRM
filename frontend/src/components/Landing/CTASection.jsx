import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  const navigate = useNavigate()

  return (
    <section id="cta" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-400/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Free 14-day trial • No credit card required
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Start managing your business{' '}
            <span className="relative inline-block">
              smarter
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 8 Q 50 2, 100 6 Q 150 10, 198 4" stroke="rgba(255,255,255,0.4)" strokeWidth="3" strokeLinecap="round" fill="none" />
              </svg>
            </span>{' '}
            today
          </h2>

          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of businesses already using our AI-powered CRM to
            streamline operations, boost sales, and deliver exceptional customer
            experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/login')}
              id="cta-get-started-btn"
              className="group inline-flex items-center justify-center gap-2 px-10 py-4 text-lg font-bold text-primary-700 bg-white rounded-2xl hover:bg-neutral-100 shadow-2xl shadow-black/20 hover:-translate-y-1 transition-all duration-300"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                const el = document.querySelector('#contact')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              id="cta-contact-btn"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 text-lg font-bold text-white rounded-2xl border-2 border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Talk to Sales
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/50 text-sm">
            {['🔒 SOC2 Compliant', '⚡ 99.9% Uptime', '🌍 Used in 50+ Countries', '🏆 #1 Rated CRM'].map((item) => (
              <span key={item} className="flex items-center gap-1">{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
