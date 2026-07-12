const authService = require("@admin/services/authService");
const handleError = require("@shared/utils/errorHandler");
const { toLoginDto } = require("@admin/dto/auth/loginDto");


exports.login = async (req, res) => {
    try {

        const loginData = toLoginDto(req.body);

        const result = await authService.login(loginData);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            ...result
        });

    } catch (error) {

        return handleError(res, error, 401);

    }
};