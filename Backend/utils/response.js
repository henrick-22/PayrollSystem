class Response {

    static success(payload = null, message = "Success") {
        // Kapag ang ipinasang payload ay may ksamang 'pagination' at 'data'
        if (payload && typeof payload === 'object' && 'pagination' in payload && 'data' in payload) {
            return {
                success: true,
                message,
                data: payload.data,          // Flat na array/data lang
                pagination: payload.pagination // Direct pagination sa top-level!
            };
        }

        // Standard na response kapag ordinaryong data o array lang
        return {
            success: true,
            message,
            data: payload
        };
    }

    static created(data = null, message = "Created successfully.") {
        return {
            success: true,
            message,
            data
        };
    }

    static error(message = "Error") {
        return {
            success: false,
            message
        };
    }
}

module.exports = Response;