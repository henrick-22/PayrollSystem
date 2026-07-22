const employeeService = require("@hr/services/employeeService");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

const { 
    toCreateEmployeeDto, 
    toUpdateEmployeeDto, 
    toEmployeeResponseDto, 
    toEmployeeListResponseDto
} = require("@hr/dto/employee/employeeDto");

exports.getEmployees = async (req, res) => {
    try {
        const employees = await employeeService.getEmployees(req.query);
        const formattedData = toEmployeeListResponseDto(employees.data);
        
        return res.status(200).json(
            Response.success({
                ...employees,
                data: formattedData
            }, "Employees retrieved successfully.")
        );
    } catch (error) {
        return handleError(res, error, 500);
    }
};

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await employeeService.getById(id);
        
        if (!employee) {
            return handleError(res, "Employee not found", 404);
        }

        const formattedEmployee = toEmployeeResponseDto(employee);

        return res.status(200).json(
            Response.success(formattedEmployee, "Employee retrieved successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.create = async (req, res) => {
    try {
        const employeeData = toCreateEmployeeDto(req.body);
        
        const employeeId = await employeeService.create(employeeData, {
            userId: req.user?.id, 
            ipAddress: req.ip
        });
        
        return res.status(201).json(
            Response.success({ id: employeeId }, "Employee created successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = toUpdateEmployeeDto(req.body);
        
        await employeeService.update(id, updateData, {
            userId: req.user?.id,
            ipAddress: req.ip
        });
        
        return res.status(200).json(
            Response.success(null, "Employee updated successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};

exports.remove = async (req, res) => {
    try {
        const { id } = req.params;
        
        await employeeService.remove(id, {
            userId: req.user?.id,
            ipAddress: req.ip
        });

        return res.status(200).json(
            Response.success(null, "Employee deleted successfully.")
        );
    } catch (error) {
        return handleError(res, error);
    }
};