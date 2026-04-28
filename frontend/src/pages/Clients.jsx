import { useState, useEffect } from 'react'
import { Plus, Building2, Mail, Phone, Globe, MapPin, Users, Briefcase, Ticket, X, Check, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { clientService } from '../services/clientService'
import { PageTransition } from '../components/Layout/PageTransition'

function Clients() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ companyName: '', industry: '', email: '', phone: '', city: '', country: 'India' })
  const [formLoading, setFormLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => { fetchClients() }, [])

  const fetchClients = async () => {
    try {
      setLoading(true)
      const data = await clientService.getAll()
      setClients(Array.isArray(data) ? data : [])
    } catch (e) { console.error('Error:', e) }
    finally { setLoading(false) }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    try {
      await clientService.create(form)
      await fetchClients()
      setShowModal(false)
      setForm({ companyName: '', industry: '', email: '', phone: '', city: '', country: 'India' })
      setSuccess('Client created!'); setTimeout(() => setSuccess(''), 3000)
    } catch (e) { console.error(e) }
    finally { setFormLoading(false) }
  }

  const filtered = search ? clients.filter(c => c.companyName.toLowerCase().includes(search.toLowerCase()) || c.industry?.toLowerCase().includes(search.toLowerCase())) : clients

  const industries = [...new Set(clients.map(c => c.industry).filter(Boolean))]

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Clients</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage your company accounts</p>
          </div>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 text-white font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 shadow-lg transition-all">
            <Plus className="w-5 h-5" /> Add Client
          </button>
        </div>

        <AnimatePresence>{success && <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 text-emerald-700 font-medium"><Check className="w-5 h-5"/>{success}</motion.div>}</AnimatePresence>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"/>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <div className="text-3xl font-bold text-primary-600">{clients.length}</div>
            <p className="text-sm text-neutral-500 mt-1">Total Clients</p>
          </div>
          {industries.slice(0, 3).map(ind => (
            <div key={ind} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">{clients.filter(c => c.industry === ind).length}</div>
              <p className="text-sm text-neutral-500 mt-1">{ind}</p>
            </div>
          ))}
        </div>

        {/* Client Cards */}
        {loading ? (
          <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"/></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-neutral-500"><Building2 className="w-12 h-12 mx-auto mb-3 opacity-30"/><p>No clients found</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(client => (
              <motion.div key={client.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} whileHover={{y:-2}}
                onClick={() => navigate(`/dashboard/clients/${client.id}`)}
                className="p-5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 cursor-pointer hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-600 transition-all">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">{client.companyName.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-neutral-900 dark:text-white truncate">{client.companyName}</h3>
                    {client.industry && <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">{client.industry}</span>}
                  </div>
                </div>
                <div className="space-y-1.5 text-sm text-neutral-500 dark:text-neutral-400">
                  {client.email && <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5"/>{client.email}</div>}
                  {client.phone && <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5"/>{client.phone}</div>}
                  {client.city && <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5"/>{client.city}, {client.country}</div>}
                </div>
                {client._count && (
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-700 text-xs text-neutral-500">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3"/>{client._count.contacts} contacts</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3"/>{client._count.deals} deals</span>
                    <span className="flex items-center gap-1"><Ticket className="w-3 h-3"/>{client._count.tickets} tickets</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Create Modal */}
        <AnimatePresence>
          {showModal && (
            <>
              <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setShowModal(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"/>
              <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}} className="fixed inset-0 flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl w-full max-w-md border border-neutral-200 dark:border-neutral-700">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Add Client</h3>
                    <button onClick={() => setShowModal(false)} className="p-2 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700"><X className="w-5 h-5"/></button>
                  </div>
                  <form onSubmit={handleCreate} className="p-6 space-y-4">
                    <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Company Name *</label><input type="text" required value={form.companyName} onChange={e=>setForm({...form,companyName:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Industry</label><input type="text" value={form.industry} onChange={e=>setForm({...form,industry:e.target.value})} placeholder="Technology" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                      <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">City</label><input type="text" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="Bangalore" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                    </div>
                    <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Email</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                    <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Phone</label><input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={()=>setShowModal(false)} className="flex-1 px-4 py-3 rounded-xl font-semibold text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-700">Cancel</button>
                      <button type="submit" disabled={formLoading} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg disabled:opacity-60">
                        {formLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Plus className="w-4 h-4"/>Add Client</>}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
export default Clients
