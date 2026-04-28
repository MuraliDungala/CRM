function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Welcome to CRM</h2>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">User Profile</span>
        </div>
      </div>
    </header>
  )
}

export default Header
