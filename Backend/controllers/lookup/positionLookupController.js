const positionLookupService = require("../../services/lookup/positionLookupService");
const { toPositionListDto } = require("../../dto/lookup/positionDto");
const Response = require("../../utils/response");
const handleError = require("../../utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const positionsLookup = await positionLookupService.getAll();
        const formattedData = toPositionListDto(positionsLookup);

        return res.status(200).json(
            Response.success(
                formattedData,
                "Position lookup list retrieved successfully."
            )
        );
    }
    catch (error) {
        return handleError(res, error, 500);
    }
};