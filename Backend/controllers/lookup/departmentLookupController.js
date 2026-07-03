const departmentLookupService = require("../../services/lookup/departmentLookupService");
const { toDepartmentListDto } = require("../../dto/lookup/departmentDto");
const Response = require("../../utils/response");
const handleError = require("../../utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const departmentsLookup = await departmentLookupService.getAll();
        const formattedData = toDepartmentListDto(departmentsLookup);

        return res.status(200).json(
            Response.success(
                formattedData, 
                "Department lookup list retrieved successfully."
            )
        );
    }
    catch (error) {
        return handleError(res, error, 500);
    }
};