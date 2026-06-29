const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authModel = require('../models/authModel');

exports.login = async ({ username, password }) => {

    const user = await authModel.findByUsername(username);

    if (!user) {
        throw new Error('Invalid username or password');
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        throw new Error('Invalid username or password');
    }

    const token = jwt.sign(
        {
            id: user.id,
            username: user.username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '8h'
        }
    );

    return {
        success: true,
        token,
        user: {
            id: user.id,
            username: user.username
        }
    };

};