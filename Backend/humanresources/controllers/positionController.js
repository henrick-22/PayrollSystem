const positionService = require("@hr/services/positionService");
const {
    toPositionDto,
    toPositionListDto
} = require("@hr/dto/positionDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const positions = await positionService.getAll();

        return res.status(200).json(
            Response.success(
                toPositionListDto(positions),
                "Positions retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.getById = async (req, res) => {
    try {
        const position = await positionService.getById(req.params.id);

        if (!position) {
            return handleError(res, "Position not found.", 404);
        }

        return res.status(200).json(
            Response.success(
                toPositionDto(position),
                "Position retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.create = async (req, res) => {
    try {
        const id = await positionService.create(req.body);

        return res.status(201).json(
            Response.success(
                { id },
                "Position created successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.update = async (req, res) => {
    try {
        await positionService.update(req.params.id, req.body);

        return res.status(200).json(
            Response.success(
                null,
                "Position updated successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.delete = async (req, res) => {
    try {
        await positionService.delete(req.params.id);

        return res.status(200).json(
            Response.success(
                null,
                "Position deleted successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};