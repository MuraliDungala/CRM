import { Navigate } from 'react-router-dom'

/**
 * ProtectedRoute - Wraps private pages
 * Checks for JWT token in localStorage
 * Redirects to /login if not authenticated
 */
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token') || localStorage.getItem('crm_token')

  console.log('🔒 ProtectedRoute check — Token:', token ? 'present' : 'missing')

  if (!token) {
    console.log('⛔ No token found — redirecting to /login')
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
