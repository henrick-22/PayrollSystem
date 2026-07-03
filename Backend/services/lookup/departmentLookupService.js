const departmentModel = require("../../models/departmentModel");

exports.getAll = async () => {

    return await departmentModel.getAll();

};