const jwt = require('jsonwebtoken');
const User = require('../models/User');

const checkAdminPermission = async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return { status: 401, message: 'Missing or invalid token' };
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return { status: 404, message: 'User not found' };
        }

        if (user.permission !== 1) {
            return { status: 403, message: 'Access denied. Admins only.' };
        }

        return { status: 200, user };
    } catch (error) {
        return { status: 401, message: 'Invalid or expired token' };
    }
};

module.exports = checkAdminPermission;
