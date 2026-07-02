const employeeService = require("../services/employeeService");

exports.getAllEmployees = async (req, res) => {

    try {

        const employees = await employeeService.getAllEmployees();

        res.json(employees);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};