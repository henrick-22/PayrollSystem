const genderService = require("@hr/services/genderService");
const { toGenderListDto } = require("@hr/dto/genderDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const genders = await genderService.getAll();
        const formattedData = toGenderListDto(genders);

        return res.status(200).json(
            Response.success(
                formattedData,
                "Genders retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error, 500);
    }
};