const positionModel = require("@hr/models/positionModel");

exports.getAll = async () => {

    return await positionModel.getAll();

};