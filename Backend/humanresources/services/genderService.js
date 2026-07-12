const genderModel = require("@hr/models/genderModel");

exports.getAll = async () => {

    return await genderModel.getAll();

};