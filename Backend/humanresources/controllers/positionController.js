const positionService = require("@hr/services/positionService");
const { toPositionListDto } = require("@hr/dto/positionDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const positions = await positionService.getAll();
        const formattedData = toPositionListDto(positions);

        return res.status(200).json(
            Response.success(
                formattedData,
                "Positions retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error, 500);
    }
};