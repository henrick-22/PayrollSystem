const genderModel = require("@hr/models/genderModel");
const Validator = require("@shared/utils/validator");
const Transaction = require("@shared/utils/transaction");

const GenderValidator = {

    validate(gender) {

        Validator.requiredFields(gender, {
            name: "Gender Name"
        });

    }

};

exports.getAll = async () => {
    return await genderModel.getAll();
};

exports.getById = async (id) => {

    const gender = await genderModel.getById(id);

    if (!gender) {
        throw new Error("Gender not found.");
    }

    return gender;

};

exports.create = async (gender) =>

    Transaction.run(async () => {

        GenderValidator.validate(gender);

        const nameExists = await genderModel.nameExists(
            gender.name
        );

        if (nameExists) {
            throw new Error("Gender name already exists.");
        }

        return await genderModel.create(
            gender
        );

    });

exports.update = async (id, gender) =>

    Transaction.run(async () => {

        GenderValidator.validate(gender);

        const nameExists = await genderModel.nameExists(
            gender.name,
            id
        );

        if (nameExists) {
            throw new Error("Gender name already exists.");
        }

        await genderModel.update(
            id,
            gender
        );

    });

exports.delete = async (id) =>

    Transaction.run(async () => {

        await genderModel.delete(
            id
        );

    });