const db = require("@config/db");
const employeeModel = require("@hr/models/employeeModel");
const Validator = require("@shared/utils/validator");
const Transaction = require("@shared/utils/transaction");

const EmployeeValidator = {

    validate(employee) {

        Validator.requiredFields(employee, {
            first_name: "First Name",
            last_name: "Last Name",
            email: "Email",
            birth_date: "Birth Date",
            hire_date: "Hire Date",
            salary: "Salary",
            department_id: "Department",
            position_id: "Position",
            gender_id: "Gender"
        });

        Validator.email(employee.email);

        Validator.min(employee.salary, 0, "Salary");

    }

};

exports.getEmployees = async (params) => {
    return await employeeModel.getEmployees(params);
};

exports.getById = async (id) => {

    const employee = await employeeModel.getById(id);

    if (!employee) {
        throw new Error("Employee not found.");
    }
    return employee;

};

exports.create = async (employee) =>

    Transaction.run(async (connection) => {

        EmployeeValidator.validate(employee);

        const emailExists = await employeeModel.emailExists(
            connection,
            employee.email
        );

        if (emailExists) {
            throw new Error("Email already exists.");
        }

        return await employeeModel.create(
            connection,
            employee
        );

    });

exports.update = async (id, employee) => 
    Transaction.run(async (connection) => {

        EmployeeValidator.validate(employee);

        const emailExists = await employeeModel.emailExists(
            connection,
            employee.email,
            id
        );
        if (emailExists) {
            throw new Error("Email already exists.");
        }

        const hireDate = new Date(employee.hire_date);
        const sepDate = employee.separation_date ? new Date(employee.separation_date) : null;

        if (sepDate && sepDate < hireDate) {
            throw new Error("Separation date cannot be earlier than hire date.");
        }

        const employeeDataWithStatus = {
            ...employee,
            active: sepDate ? 0 : 1
        };

        await employeeModel.update(
            connection,
            id,
            employeeDataWithStatus
        );
    });

exports.remove = async (id) =>

    Transaction.run(async (connection) => {

        await employeeModel.remove(
            connection,
            id
        );

    });