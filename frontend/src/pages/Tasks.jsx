import { useState, useEffect } from 'react'
import { Plus, CheckCircle2, Clock, AlertTriangle, Circle, Calendar, User, Link2, X, Briefcase, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { taskService } from '../services/taskService'
import { PageTransition } from '../components/Layout/PageTransition'

const priorityColors = { URGENT: 'bg-red-100 text-red-700 border-red-200', HIGH: 'bg-orange-100 text-orange-700 border-orange-200', MEDIUM: 'bg-blue-100 text-blue-700 border-blue-200', LOW: 'bg-gray-100 text-gray-600 border-gray-200' }
const statusIcons = { TODO: Circle, IN_PROGRESS: Clock, COMPLETED: CheckCircle2, CANCELLED: X }

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', priority: 'MEDIUM', dueDate: '' })
  const [formLoading, setFormLoading] = useState(false)
  const [success, setSuccess] = useState('')

  useEffect(() => { fetchTasks() }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const data = await taskService.getAll()
      setTasks(Array.isArray(data) ? data : [])
    } catch (e) { console.error('Error loading tasks:', e) }
    finally { setLoading(false) }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    try {
      await taskService.create({ ...form, dueDate: form.dueDate || undefined })
      await fetchTasks()
      setShowModal(false)
      setForm({ title: '', description: '', priority: 'MEDIUM', dueDate: '' })
      setSuccess('Task created!'); setTimeout(() => setSuccess(''), 3000)
    } catch (e) { console.error('Error creating task:', e) }
    finally { setFormLoading(false) }
  }

  const toggleComplete = async (task) => {
    const newStatus = task.status === 'COMPLETED' ? 'TODO' : 'COMPLETED'
    try {
      await taskService.update(task.id, { status: newStatus })
      setTasks(tasks.map(t => t.id === task.id ? { ...t, status: newStatus, completedAt: newStatus === 'COMPLETED' ? new Date().toISOString() : null } : t))
    } catch (e) { console.error(e) }
  }

  const deleteTask = async (id) => {
    if (!confirm('Delete this task?')) return
    try { await taskService.delete(id); setTasks(tasks.filter(t => t.id !== id)) } catch (e) { console.error(e) }
  }

  const isOverdue = (task) => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED'
  const filtered = filter === 'all' ? tasks : filter === 'overdue' ? tasks.filter(isOverdue) : tasks.filter(t => t.status === filter)
  const counts = { all: tasks.length, TODO: tasks.filter(t => t.status === 'TODO').length, IN_PROGRESS: tasks.filter(t => t.status === 'IN_PROGRESS').length, COMPLETED: tasks.filter(t => t.status === 'COMPLETED').length, overdue: tasks.filter(isOverdue).length }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Tasks</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage your team's tasks and deadlines</p>
          </div>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-3 text-white font-semibold rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 shadow-lg transition-all">
            <Plus className="w-5 h-5" /> New Task
          </button>
        </div>

        <AnimatePresence>{success && <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 font-medium"><CheckCircle2 className="w-5 h-5"/>{success}</motion.div>}</AnimatePresence>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'All', key: 'all', icon: Briefcase, color: 'text-neutral-600' },
            { label: 'To Do', key: 'TODO', icon: Circle, color: 'text-blue-600' },
            { label: 'In Progress', key: 'IN_PROGRESS', icon: Clock, color: 'text-amber-600' },
            { label: 'Completed', key: 'COMPLETED', icon: CheckCircle2, color: 'text-emerald-600' },
            { label: 'Overdue', key: 'overdue', icon: AlertTriangle, color: 'text-red-600' },
          ].map(s => (
            <button key={s.key} onClick={() => setFilter(s.key)} className={`p-4 rounded-xl border-2 transition-all ${filter === s.key ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800'}`}>
              <s.icon className={`w-5 h-5 ${s.color} mb-1`} />
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">{counts[s.key]}</div>
              <div className="text-xs text-neutral-500">{s.label}</div>
            </button>
          ))}
        </div>

        {/* Task List */}
        {loading ? (
          <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"/></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-neutral-500 dark:text-neutral-400">
            <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No tasks found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(task => {
              const Icon = statusIcons[task.status] || Circle
              const overdue = isOverdue(task)
              return (
                <motion.div key={task.id} layout initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
                  className={`p-4 rounded-xl border-2 bg-white dark:bg-neutral-800 transition-all ${overdue ? 'border-red-300 dark:border-red-700' : 'border-neutral-200 dark:border-neutral-700'}`}>
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleComplete(task)} className={`mt-1 flex-shrink-0 ${task.status === 'COMPLETED' ? 'text-emerald-500' : 'text-neutral-400 hover:text-primary-500'}`}>
                      <Icon className="w-5 h-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className={`font-semibold ${task.status === 'COMPLETED' ? 'line-through text-neutral-400' : 'text-neutral-900 dark:text-white'}`}>{task.title}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${priorityColors[task.priority]}`}>{task.priority}</span>
                        {overdue && <span className="flex items-center gap-1 text-xs text-red-600 font-semibold"><AlertTriangle className="w-3 h-3"/>OVERDUE</span>}
                      </div>
                      {task.description && <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{task.description}</p>}
                      <div className="flex items-center gap-4 mt-2 text-xs text-neutral-500">
                        {task.dueDate && <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/>{new Date(task.dueDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span>}
                        {task.user && <span className="flex items-center gap-1"><User className="w-3 h-3"/>{task.user.firstName} {task.user.lastName}</span>}
                        {(task.lead || task.client) && <span className="flex items-center gap-1"><Link2 className="w-3 h-3"/>{task.lead ? `${task.lead.firstName} ${task.lead.lastName}` : task.client?.companyName}</span>}
                      </div>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="text-neutral-400 hover:text-red-500 transition-colors"><X className="w-4 h-4"/></button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}

        {/* Create Task Modal */}
        <AnimatePresence>
          {showModal && (
            <>
              <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setShowModal(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"/>
              <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}} className="fixed inset-0 flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl w-full max-w-md border border-neutral-200 dark:border-neutral-700">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">New Task</h3>
                    <button onClick={() => setShowModal(false)} className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"><X className="w-5 h-5"/></button>
                  </div>
                  <form onSubmit={handleCreate} className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Title *</label>
                      <input type="text" required value={form.title} onChange={e => setForm({...form,title:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500" placeholder="e.g. Follow up with client"/>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Description</label>
                      <textarea value={form.description} onChange={e => setForm({...form,description:e.target.value})} rows={2} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Priority</label>
                        <select value={form.priority} onChange={e => setForm({...form,priority:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="URGENT">Urgent</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Due Date</label>
                        <input type="date" value={form.dueDate} onChange={e => setForm({...form,dueDate:e.target.value})} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"/>
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 rounded-xl font-semibold text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600">Cancel</button>
                      <button type="submit" disabled={formLoading} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 shadow-lg disabled:opacity-60">
                        {formLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Plus className="w-4 h-4"/>Create</>}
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

export default Tasks
