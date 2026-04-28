import prisma from '../utils/prisma.js';
import bcrypt from 'bcryptjs';

// ADMIN ONLY: Get all users
export const getUsers = async (req, res, next) => {
    try {
        const users = await prisma.user.findMany({
            include: { role: true },
            orderBy: { createdAt: 'desc' }
        });
        
        // Remove passwords
        const usersWithoutPassword = users.map(user => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        });

        res.json(usersWithoutPassword);
    } catch (error) {
        next(error);
    }
};

// ADMIN ONLY: Create a new user
export const createUser = async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, roleName } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const role = await prisma.role.findUnique({
            where: { name: roleName }
        });

        if (!role) {
            return res.status(400).json({ error: 'Invalid role specified' });
        }

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                firstName,
                lastName,
                roleId: role.id
            },
            include: { role: true }
        });

        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        next(error);
    }
};

// ADMIN ONLY: Deactivate/Delete user
export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        
        await prisma.user.update({
            where: { id: parseInt(id) },
            data: { isActive: false }
        });

        res.json({ message: 'User deactivated successfully' });
    } catch (error) {
        next(error);
    }
};
