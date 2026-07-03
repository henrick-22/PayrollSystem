const positionModel = require("../../models/positionModel");

exports.getAll = async () => {

    return await positionModel.getAll();

};