const { 
    toWorkHistoryDto, 
    toWorkHistoryResponseDto, 
    toWorkHistoryListResponseDto 
} = require("../../dto/employee/workHistoryDto");
const workHistoryService = require("../../services/employee/workHistoryService");
const Response = require("../../utils/response");
const handleError = require("../../utils/errorHandler");

exports.getByEmployeeId = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const rows = await workHistoryService.getByEmployeeId(employeeId);
        
        // Gamitin ang list response DTO para ma-format ang array ng records
        const formattedData = toWorkHistoryListResponseDto(rows);
        
        return res.status(200).json(
            Response.success(formattedData, "Work history retrieved successfully.")
        );
    } catch (error) {
        return handleError(res, error, 500);
    }
};

exports.create = async (req, res) => {
    try {
        const { employeeId } = req.params; 
        
        // I-format ang request body gamit ang DTO
        const workHistoryData = toWorkHistoryDto(req.body);
        const id = await workHistoryService.create(employeeId, workHistoryData);

        return res.status(201).json(
            Response.created({ id }, "Work history created successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        
        // I-format ang update data gamit ang DTO
        const updateData = toWorkHistoryDto(req.body);
        await workHistoryService.update(id, updateData);

        return res.status(200).json(
            Response.success(null, "Work history updated successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.remove = async (req, res) => {
    try {
        const { id } = req.params;
        await workHistoryService.remove(id);
        
        return res.status(200).json(
            Response.success(null, "Work history deleted successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};