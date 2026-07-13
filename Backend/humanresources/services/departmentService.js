const departmentModel = require("@hr/models/departmentModel");
const Validator = require("@shared/utils/validator");
const Transaction = require("@shared/utils/transaction");

const DepartmentValidator = {

    validate(department) {

        Validator.requiredFields(department, {
            name: "Department Name"
        });

    }

};

exports.getAll = async () => {
    return await departmentModel.getAll();
};

exports.getById = async (id) => {

    const department = await departmentModel.getById(id);

    if (!department) {
        throw new Error("Department not found.");
    }

    return department;

};

exports.create = async (department) =>

    Transaction.run(async () => {

        DepartmentValidator.validate(department);

        const nameExists = await departmentModel.nameExists(
            department.name
        );

        if (nameExists) {
            throw new Error("Department name already exists.");
        }

        return await departmentModel.create(
            department
        );

    });

exports.update = async (id, department) =>

    Transaction.run(async () => {

        DepartmentValidator.validate(department);

        const nameExists = await departmentModel.nameExists(
            department.name,
            id
        );

        if (nameExists) {
            throw new Error("Department name already exists.");
        }

        await departmentModel.update(
            id,
            department
        );

    });

exports.delete = async (id) =>

    Transaction.run(async () => {

        await departmentModel.delete(
            id
        );

    });