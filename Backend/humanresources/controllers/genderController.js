const genderService = require("@hr/services/genderService");
const {
    toGenderDto,
    toGenderListDto
} = require("@hr/dto/genderDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const genders = await genderService.getAll();

        return res.status(200).json(
            Response.success(
                toGenderListDto(genders),
                "Genders retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.getById = async (req, res) => {
    try {
        const gender = await genderService.getById(req.params.id);

        if (!gender) {
            return handleError(res, "Gender not found.", 404);
        }

        return res.status(200).json(
            Response.success(
                toGenderDto(gender),
                "Gender retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.create = async (req, res) => {
    try {
        const id = await genderService.create(req.body);

        return res.status(201).json(
            Response.success(
                { id },
                "Gender created successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.update = async (req, res) => {
    try {
        await genderService.update(req.params.id, req.body);

        return res.status(200).json(
            Response.success(
                null,
                "Gender updated successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.delete = async (req, res) => {
    try {
        await genderService.delete(req.params.id);

        return res.status(200).json(
            Response.success(
                null,
                "Gender deleted successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};