const genderModel = require("../../models/genderModel");

exports.getAll = async () => {

    return await genderModel.getAll();

};