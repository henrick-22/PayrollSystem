const genderLookupService = require("../../services/lookup/genderLookupService");
const { toGenderListDto } = require("../../dto/lookup/genderDto");
const Response = require("../../utils/response");
const handleError = require("../../utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const gendersLookup = await genderLookupService.getAll();
        const formattedData = toGenderListDto(gendersLookup);

        return res.status(200).json(
            Response.success(
                formattedData,
                "Gender lookup list retrieved successfully."
            )
        );
    }
    catch (error) {
        return handleError(res, error, 500);
    }
};