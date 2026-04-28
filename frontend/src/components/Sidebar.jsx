import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Users, Briefcase, MessageSquare, Brain, BarChart3 } from 'lucide-react'

function Sidebar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <aside className="w-64 bg-gray-800 text-white shadow-lg">
      <div className="p-6">
        <h1 className="text-2xl font-bold">CRM System</h1>
      </div>
      <nav className="mt-6 space-y-2 px-3">
        <Link
          to="/"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/') 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link
          to="/leads"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/leads') 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span>Sales Leads</span>
        </Link>
        <Link
          to="/tickets"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/tickets') 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span>Support Tickets</span>
        </Link>
        <Link
          to="/analytics"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/analytics') 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span>Analytics</span>
        </Link>
        <Link
          to="/ai"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/ai') 
              ? 'bg-indigo-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Brain className="w-5 h-5" />
          <span>AI Features</span>
        </Link>
        <Link
          to="/customers"
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
            isActive('/customers') 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Customers</span>
        </Link>
      </nav>
    </aside>
  )
}

export default Sidebar
