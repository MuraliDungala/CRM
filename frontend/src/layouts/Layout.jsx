import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Sidebar } from '../components/Layout/Sidebar'
import { Navbar } from '../components/Layout/Navbar'
import FloatingChatbot from '../components/FloatingChatbot'

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-80">
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Main Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="p-6 md:p-8 space-y-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Floating Chatbot */}
      <FloatingChatbot />
    </div>
  )
}

export default Layout
