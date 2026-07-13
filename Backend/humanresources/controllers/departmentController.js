const departmentService = require("@hr/services/departmentService");
const {
    toDepartmentDto,
    toDepartmentListDto
} = require("@hr/dto/departmentDto");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.getAll = async (req, res) => {
    try {
        const departments = await departmentService.getAll();

        return res.status(200).json(
            Response.success(
                toDepartmentListDto(departments),
                "Departments retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.getById = async (req, res) => {
    try {
        const department = await departmentService.getById(req.params.id);

        if (!department) {
            return handleError(res, "Department not found.", 404);
        }

        return res.status(200).json(
            Response.success(
                toDepartmentDto(department),
                "Department retrieved successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.create = async (req, res) => {
    try {
        const id = await departmentService.create(req.body);

        return res.status(201).json(
            Response.success(
                { id },
                "Department created successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.update = async (req, res) => {
    try {
        await departmentService.update(req.params.id, req.body);

        return res.status(200).json(
            Response.success(
                null,
                "Department updated successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.delete = async (req, res) => {
    try {
        await departmentService.delete(req.params.id);

        return res.status(200).json(
            Response.success(
                null,
                "Department deleted successfully."
            )
        );
    } catch (error) {
        return handleError(res, error);
    }
};