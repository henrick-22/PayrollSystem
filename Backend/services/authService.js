const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authModel = require("../models/authModel");

exports.login = async ({ username, password }) => {

    console.log("========== LOGIN ATTEMPT ==========");
    console.log("Username:", username);
    console.log("Password:", password);

    const user = await authModel.findByUsername(username);

    console.log("User from DB:", user);

    if (!user) {
        throw new Error("Invalid username or password");
    }

    const match = await bcrypt.compare(
        password,
        user.password_hash
    );

    console.log("DB Hash:", user.password_hash);
    console.log("Password Match:", match);

    if (!match) {
        throw new Error("Invalid username or password");
    }

    const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
            role_id: user.role_id,
            role_name: user.role_name
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "8h"
        }
    );

    console.log("Login Success!");

    return {
        success: true,
        token,
        user: {
            id: user.id,
            username: user.username,
            role_id: user.role_id,
            role_name: user.role_name
        }
    };

};