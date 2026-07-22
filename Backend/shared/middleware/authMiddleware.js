const jwt = require("jsonwebtoken");
const Response = require("@shared/utils/response");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    let token = null;

    if (authHeader) {
        token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;
    } else if (req.query && req.query.token) {
        token = req.query.token;
    }

    if (!token) {
        return res.status(401).json(
            Response.error("No token provided.")
        );
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json(
            Response.error("Invalid or expired token.")
        );
    }
};