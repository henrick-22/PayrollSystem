const positionModel = require("@hr/models/positionModel");
const Validator = require("@shared/utils/validator");
const Transaction = require("@shared/utils/transaction");

const PositionValidator = {

    validate(position) {

        Validator.requiredFields(position, {
            name: "Position Name"
        });

    }

};

exports.getAll = async () => {
    return await positionModel.getAll();
};

exports.getById = async (id) => {

    const position = await positionModel.getById(id);

    if (!position) {
        throw new Error("Position not found.");
    }

    return position;

};

exports.create = async (position) =>

    Transaction.run(async () => {

        PositionValidator.validate(position);

        const nameExists = await positionModel.nameExists(
            position.name
        );

        if (nameExists) {
            throw new Error("Position name already exists.");
        }

        return await positionModel.create(
            position
        );

    });

exports.update = async (id, position) =>

    Transaction.run(async () => {

        PositionValidator.validate(position);

        const nameExists = await positionModel.nameExists(
            position.name,
            id
        );

        if (nameExists) {
            throw new Error("Position name already exists.");
        }

        await positionModel.update(
            id,
            position
        );

    });

exports.delete = async (id) =>

    Transaction.run(async () => {

        await positionModel.delete(
            id
        );

    });