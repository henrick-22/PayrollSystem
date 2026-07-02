const employeeModel = require("../models/employeeModel");

exports.getAllEmployees = async () => {

    return await employeeModel.getAll();

};