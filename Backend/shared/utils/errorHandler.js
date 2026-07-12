const Response = require("./response");

const handleError = (res, error, status = 400) => {
    console.error(error);

    return res.status(status).json(
        Response.error(error.message)
    );
};

module.exports = handleError;