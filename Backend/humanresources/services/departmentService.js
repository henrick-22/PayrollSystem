const departmentModel = require("@hr/models/departmentModel");

exports.getAll = async () => {

    return await departmentModel.getAll();

};