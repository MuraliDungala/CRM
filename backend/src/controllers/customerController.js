import prisma from '../utils/prisma.js'

export const getCustomers = async (req, res, next) => {
  try {
    console.log('📋 Fetching all customers...')
    
    const customers = await prisma.customer.findMany({
      where: { userId: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        userId: true,
        createdAt: true,
        updatedAt: true
      }
    })

    console.log(`✅ Found ${customers.length} customers`)
    
    res.status(200).json({
      success: true,
      data: customers,
      message: 'Customers fetched successfully'
    })
  } catch (error) {
    console.error('❌ Error fetching customers:', error.message)
    next(error)
  }
}

export const getCustomerById = async (req, res, next) => {
  try {
    const { id } = req.params
    console.log(`📋 Fetching customer with ID: ${id}`)
    
    const customer = await prisma.customer.findFirst({
      where: { id: parseInt(id), userId: req.user.id }
    })

    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      })
    }

    console.log(`✅ Customer found: ${customer.name}`)
    
    res.status(200).json({
      success: true,
      data: customer
    })
  } catch (error) {
    console.error('❌ Error fetching customer:', error.message)
    next(error)
  }
}

export const createCustomer = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body
    console.log(`📝 Creating new customer: ${name} (${email})`)

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      })
    }

    const customer = await prisma.customer.create({
      data: {
        name,
        email,
        phone,
        userId: req.user.id
      }
    })

    console.log(`✅ Customer created with ID: ${customer.id}`)

    res.status(201).json({
      success: true,
      data: customer,
      message: 'Customer created successfully'
    })
  } catch (error) {
    if (error.code === 'P2002') {
      console.error('❌ Email already exists:', email)
      return res.status(409).json({
        success: false,
        error: 'Email already exists'
      })
    }
    console.error('❌ Error creating customer:', error.message)
    next(error)
  }
}

export const updateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params
    const { name, email, phone } = req.body
    console.log(`✏️  Updating customer ID: ${id}`)

    const customer = await prisma.customer.update({
      where: { id: parseInt(id), userId: req.user.id },
      data: {
        name,
        email,
        phone
      }
    })

    console.log(`✅ Customer updated successfully`)

    res.status(200).json({
      success: true,
      data: customer,
      message: 'Customer updated successfully'
    })
  } catch (error) {
    if (error.code === 'P2025') {
      console.error('❌ Customer not found:', id)
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      })
    }
    console.error('❌ Error updating customer:', error.message)
    next(error)
  }
}

export const deleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params
    console.log(`🗑️  Deleting customer ID: ${id}`)

    await prisma.customer.delete({
      where: { id: parseInt(id), userId: req.user.id }
    })

    console.log(`✅ Customer deleted successfully`)

    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully'
    })
  } catch (error) {
    if (error.code === 'P2025') {
      console.error('❌ Customer not found:', id)
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      })
    }
    console.error('❌ Error deleting customer:', error.message)
    next(error)
  }
}
