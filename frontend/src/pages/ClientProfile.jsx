import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Building2, Mail, Phone, Globe, MapPin, Users, Briefcase, Ticket, Clock, MessageSquare, Plus, X, PhoneCall, Calendar, FileText, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clientService } from '../services/clientService'
import { communicationService } from '../services/communicationService'
import { formatCurrencyINR } from '../utils/currencyFormatter'

const tabs = ['Overview', 'Contacts', 'Deals', 'Tickets', 'Timeline']
const commTypeIcons = { PHONE_CALL: PhoneCall, EMAIL: Mail, WHATSAPP: MessageSquare, SMS: MessageSquare, MEETING: Calendar, NOTE: FileText }
const commTypeColors = { PHONE_CALL: 'bg-blue-100 text-blue-600', EMAIL: 'bg-purple-100 text-purple-600', WHATSAPP: 'bg-green-100 text-green-600', MEETING: 'bg-amber-100 text-amber-600' }

function ClientProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [client, setClient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('Overview')
  const [showLogModal, setShowLogModal] = useState(false)
  const [logForm, setLogForm] = useState({ type: 'PHONE_CALL', subject: '', content: '', recipient: '' })
  const [logLoading, setLogLoading] = useState(false)

  useEffect(() => { fetchClient() }, [id])

  const fetchClient = async () => {
    try {
      setLoading(true)
      const data = await clientService.getById(id)
      setClient(data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  const handleLogCommunication = async (e) => {
    e.preventDefault()
    setLogLoading(true)
    try {
      await communicationService.create({ ...logForm, clientId: parseInt(id) })
      await fetchClient()
      setShowLogModal(false)
      setLogForm({ type: 'PHONE_CALL', subject: '', content: '', recipient: '' })
    } catch (e) { console.error(e) }
    finally { setLogLoading(false) }
  }

  if (loading) return <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"/></div>
  if (!client) return <div className="text-center py-16 text-neutral-500">Client not found</div>

  const timeline = [...(client.activities || []).map(a => ({ ...a, _type: 'activity' })), ...(client.communications || []).map(c => ({ ...c, _type: 'communication' }))].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <button onClick={() => navigate('/dashboard/clients')} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-primary-600 transition-colors"><ArrowLeft className="w-4 h-4"/>Back to Clients</button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold">{client.companyName.charAt(0)}</div>
          <div>
            <h1 className="text-3xl font-bold">{client.companyName}</h1>
            <div className="flex items-center gap-3 text-white/80 text-sm mt-1">
              {client.industry && <span className="px-2 py-0.5 rounded-full bg-white/20">{client.industry}</span>}
              {client.city && <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/>{client.city}</span>}
            </div>
          </div>
        </div>
        <button onClick={() => setShowLogModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 font-semibold text-sm transition-all">
          <Plus className="w-4 h-4"/>Log Activity
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl p-1">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === tab ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}>{tab}</button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-3">
            <h3 className="font-bold text-neutral-900 dark:text-white">Company Details</h3>
            {client.email && <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"><Mail className="w-4 h-4 text-neutral-400"/>{client.email}</div>}
            {client.phone && <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"><Phone className="w-4 h-4 text-neutral-400"/>{client.phone}</div>}
            {client.websiteUrl && <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"><Globe className="w-4 h-4 text-neutral-400"/>{client.websiteUrl}</div>}
            {client.address && <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"><MapPin className="w-4 h-4 text-neutral-400"/>{client.address}</div>}
            {client.description && <p className="text-sm text-neutral-500 pt-2 border-t border-neutral-100 dark:border-neutral-700">{client.description}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{ label: 'Contacts', count: client.contacts?.length || 0, icon: Users, color: 'text-blue-600' }, { label: 'Deals', count: client.deals?.length || 0, icon: Briefcase, color: 'text-emerald-600' }, { label: 'Tickets', count: client.tickets?.length || 0, icon: Ticket, color: 'text-amber-600' }, { label: 'Activities', count: client.activities?.length || 0, icon: Clock, color: 'text-purple-600' }].map(s => (
              <div key={s.label} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <s.icon className={`w-5 h-5 ${s.color} mb-2`}/><div className="text-2xl font-bold text-neutral-900 dark:text-white">{s.count}</div><p className="text-xs text-neutral-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Contacts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(client.contacts || []).map(c => (
            <div key={c.id} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">{c.firstName.charAt(0)}</div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white">{c.firstName} {c.lastName} {c.isPrimary && <span className="text-xs bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded-full ml-1">Primary</span>}</h4>
                  <p className="text-xs text-neutral-500">{c.title || 'Contact'}</p>
                </div>
              </div>
              <div className="mt-2 space-y-1 text-sm text-neutral-500"><div className="flex items-center gap-2"><Mail className="w-3 h-3"/>{c.email}</div>{c.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3"/>{c.phone}</div>}</div>
            </div>
          ))}
          {(!client.contacts || client.contacts.length === 0) && <p className="text-neutral-500 col-span-2 text-center py-8">No contacts yet</p>}
        </div>
      )}

      {activeTab === 'Deals' && (
        <div className="space-y-3">
          {(client.deals || []).map(d => (
            <div key={d.id} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
              <div><h4 className="font-semibold text-neutral-900 dark:text-white">{d.name}</h4><p className="text-sm text-neutral-500">{d.stage.replace(/_/g, ' ')}</p></div>
              <div className="text-right"><div className="font-bold text-neutral-900 dark:text-white">{formatCurrencyINR(d.amount)}</div><div className="text-xs text-neutral-500">{d.probability}% probability</div></div>
            </div>
          ))}
          {(!client.deals || client.deals.length === 0) && <p className="text-neutral-500 text-center py-8">No deals yet</p>}
        </div>
      )}

      {activeTab === 'Tickets' && (
        <div className="space-y-3">
          {(client.tickets || []).map(t => (
            <div key={t.id} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
              <div><h4 className="font-semibold text-neutral-900 dark:text-white">{t.subject}</h4><p className="text-xs text-neutral-500">{t.ticketNumber} · {t.user ? `${t.user.firstName}` : 'Unassigned'}</p></div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${t.status === 'OPEN' ? 'bg-blue-100 text-blue-700' : t.status === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{t.status.replace(/_/g, ' ')}</span>
            </div>
          ))}
          {(!client.tickets || client.tickets.length === 0) && <p className="text-neutral-500 text-center py-8">No tickets yet</p>}
        </div>
      )}

      {activeTab === 'Timeline' && (
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-neutral-200 dark:bg-neutral-700"/>
          <div className="space-y-4">
            {timeline.map((item, i) => {
              const IconComp = item._type === 'communication' ? (commTypeIcons[item.type] || MessageSquare) : Clock
              const colorClass = item._type === 'communication' ? (commTypeColors[item.type] || 'bg-neutral-100 text-neutral-600') : 'bg-primary-100 text-primary-600'
              return (
                <div key={`${item._type}-${item.id}`} className="relative pl-12">
                  <div className={`absolute left-2.5 w-6 h-6 rounded-full flex items-center justify-center ${colorClass}`}><IconComp className="w-3 h-3"/></div>
                  <div className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-sm text-neutral-900 dark:text-white">{item.title || item.subject || item.type.replace(/_/g, ' ')}</h4>
                      <span className="text-xs text-neutral-400">{new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    {(item.content || item.description) && <p className="text-sm text-neutral-500">{item.content || item.description}</p>}
                    {item.user && <p className="text-xs text-neutral-400 mt-1">by {item.user.firstName} {item.user.lastName}</p>}
                  </div>
                </div>
              )
            })}
            {timeline.length === 0 && <p className="text-neutral-500 text-center py-8 pl-12">No activity yet</p>}
          </div>
        </div>
      )}

      {/* Log Communication Modal */}
      <AnimatePresence>
        {showLogModal && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setShowLogModal(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"/>
            <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}} className="fixed inset-0 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl w-full max-w-md border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Log Activity</h3>
                  <button onClick={()=>setShowLogModal(false)} className="p-2 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700"><X className="w-5 h-5"/></button>
                </div>
                <form onSubmit={handleLogCommunication} className="p-6 space-y-4">
                  <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Type</label>
                    <select value={logForm.type} onChange={e=>setLogForm({...logForm,type:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500">
                      <option value="PHONE_CALL">Phone Call</option><option value="EMAIL">Email</option><option value="WHATSAPP">WhatsApp</option><option value="SMS">SMS</option>
                    </select>
                  </div>
                  <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Subject</label><input type="text" value={logForm.subject} onChange={e=>setLogForm({...logForm,subject:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                  <div><label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Details *</label><textarea required rows={3} value={logForm.content} onChange={e=>setLogForm({...logForm,content:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/></div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={()=>setShowLogModal(false)} className="flex-1 px-4 py-3 rounded-xl font-semibold text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-700">Cancel</button>
                    <button type="submit" disabled={logLoading} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg disabled:opacity-60">
                      {logLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Send className="w-4 h-4"/>Log</>}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
export default ClientProfile
