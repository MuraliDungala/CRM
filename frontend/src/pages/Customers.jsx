import { useState, useEffect } from 'react'
import { AlertCircle, Plus, Edit2, Trash2, Mail, Phone, X, Check, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import customerService from '../services/customerService'
import { DataTable } from '../components/UI/DataTable'
import { Badge } from '../components/UI/Badge'
import { Button } from '../components/UI/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../components/UI/Card'
import { LoadingSpinner, EmptyState } from '../components/UI/LoadingStates'
import { PageTransition } from '../components/Layout/PageTransition'

function Customers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      setLoading(true)
      setError(null)

      console.log('🔄 Fetching customers from API...')
      const response = await customerService.getAll()
      const customersData = response.data || response

      console.log('✅ Customers loaded:', customersData)
      setCustomers(Array.isArray(customersData) ? customersData : [])
    } catch (err) {
      console.error('❌ Error fetching customers:', err)
      setError('Failed to fetch customers. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRetry = () => {
    fetchCustomers()
  }

  const handleOpenModal = () => {
    setFormData({ name: '', email: '', phone: '' })
    setFormError('')
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setFormData({ name: '', email: '', phone: '' })
    setFormError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    setFormError('')

    // Validation
    if (!formData.name.trim() || !formData.email.trim()) {
      setFormError('Name and email are required.')
      setFormLoading(false)
      return
    }

    try {
      console.log('📝 Creating customer:', formData)
      const response = await customerService.create(formData)
      console.log('✅ Customer created:', response)

      // Refresh the customer list
      await fetchCustomers()

      // Show success and close modal
      setShowModal(false)
      setFormData({ name: '', email: '', phone: '' })
      setSuccessMessage(`Customer "${formData.name}" added successfully!`)
      setTimeout(() => setSuccessMessage(''), 4000)
    } catch (err) {
      console.error('❌ Error creating customer:', err)
      const message = err.response?.data?.error || err.message || 'Failed to create customer.'
      setFormError(message)
    } finally {
      setFormLoading(false)
    }
  }

  const handleDeleteCustomer = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        console.log('🗑️ Deleting customer:', id)
        await customerService.delete(id)
        setCustomers(customers.filter(c => c.id !== id))
        setSuccessMessage('Customer deleted successfully!')
        setTimeout(() => setSuccessMessage(''), 3000)
      } catch (err) {
        console.error('❌ Error deleting customer:', err)
        setError('Failed to delete customer.')
      }
    }
  }

  const customerColumns = [
    {
      key: 'name',
      label: 'Customer Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xs font-bold">
            {value?.charAt(0) || '?'}
          </div>
          <div>
            <p className="font-medium text-neutral-900 dark:text-white">{value}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">ID: {row.id}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      render: (value) => (
        <a href={`mailto:${value}`} className="text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
          <Mail size={14} />
          {value}
        </a>
      ),
    },
    {
      key: 'phone',
      label: 'Phone',
      sortable: false,
      render: (value) => (
        <div className="flex items-center gap-1">
          <Phone size={14} />
          {value || 'N/A'}
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Joined',
      sortable: true,
      render: (value) => value ? new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A',
    },
  ]

  const renderCustomerActions = (customer) => (
    <>
      <Button variant="ghost" size="sm" icon={Edit2} />
      <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDeleteCustomer(customer.id)} />
    </>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <PageTransition>
      <motion.div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">
              Customers
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">
              Manage your customer database
            </p>
          </div>
          <Button icon={Plus} size="lg" onClick={handleOpenModal} id="add-customer-btn">
            Add Customer
          </Button>
        </div>

        {/* Success Alert */}
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
            >
              <Check className="w-5 h-5" />
              <span className="font-medium">{successMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-900 dark:text-red-200 font-medium">Error loading customers</p>
              <p className="text-red-700 dark:text-red-300 text-sm mt-1">{error}</p>
              <Button onClick={handleRetry} variant="danger" size="sm" className="mt-3">
                Try Again
              </Button>
            </div>
          </motion.div>
        )}

        {/* Stats */}
        {customers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent>
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {customers.length}
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Total Customers
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400">
                  {Math.round(customers.length * 0.75)}
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Active This Month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="text-3xl font-bold text-success-600 dark:text-success-400">
                  92%
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Retention Rate
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Customers Table */}
        {customers && customers.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>All Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={customerColumns}
                data={customers}
                searchPlaceholder="Search customers by name or email..."
                renderActions={renderCustomerActions}
              />
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent>
              <EmptyState
                icon={Mail}
                title="No customers yet"
                description="Get started by adding your first customer"
                action={<Button icon={Plus} onClick={handleOpenModal}>Add Customer</Button>}
              />
            </CardContent>
          </Card>
        )}

        {/* ===== ADD CUSTOMER MODAL ===== */}
        <AnimatePresence>
          {showModal && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseModal}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              />

              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-4"
              >
                <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl w-full max-w-md border border-neutral-200 dark:border-neutral-700 overflow-hidden">
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Add Customer</h3>
                        <p className="text-xs text-neutral-500">Fill in the details below</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCloseModal}
                      className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Modal Body */}
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Error */}
                    {formError && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {formError}
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rajesh Patel"
                        required
                        id="customer-name"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white placeholder-neutral-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rajesh@company.com"
                        required
                        id="customer-email"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white placeholder-neutral-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        id="customer-phone"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white placeholder-neutral-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="flex-1 px-4 py-3 rounded-xl font-semibold text-sm text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={formLoading}
                        id="submit-customer-btn"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 shadow-lg shadow-primary-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {formLoading ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Add Customer
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </PageTransition>
  )
}

export default Customers
