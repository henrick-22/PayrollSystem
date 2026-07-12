const departmentService = require("@hr/services/departmentService");
const { toDepartmentListDto } = require("@hr/dto/departmentDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const departments = await departmentService.getAll();
        const formattedData = toDepartmentListDto(departments);

        return res.status(200).json(
            Response.success(
                formattedData,
                "Departments retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error, 500);
    }
};