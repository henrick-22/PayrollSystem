const Transaction = require("../../utils/transaction");
const Validator = require("../../utils/validator");
const workHistoryModel = require("../../models/employee/workHistoryModel");

const WorkHistoryValidator = {

    validate(workHistory) {

        Validator.requiredFields(workHistory, {
            company_name: "Company Name",
            position: "Position",
            date_from: "Date From"
        });

        Validator.min(
            workHistory.salary,
            0,
            "Salary"
        );

        Validator.dateRange(
            workHistory.date_from,
            workHistory.date_to
        );

    }

};

exports.getByEmployeeId = async (employeeId) => {
    return await workHistoryModel.getByEmployeeId(employeeId);
};

exports.create = async (
    employeeId,
    workHistory
) =>

    Transaction.run(async (connection) => {

        WorkHistoryValidator.validate(workHistory);

        return await workHistoryModel.create(
            connection,
            employeeId,
            workHistory
        );

    });

exports.update = async (
    id,
    workHistory
) =>

    Transaction.run(async (connection) => {

        WorkHistoryValidator.validate(workHistory);

        return await workHistoryModel.update(
            connection,
            id,
            workHistory
        );

    });

exports.remove = async (id) =>

    Transaction.run(async (connection) => {

        return await workHistoryModel.remove(
            connection,
            id
        );

    });