const getClientIp = (req) => {
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    return req.ip || req.connection.remoteAddress || null;
};

exports.extractIp = (req, res, next) => {
    req.clientIp = getClientIp(req);
    next();
};