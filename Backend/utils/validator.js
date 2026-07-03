class Validator {

    static required(value, fieldName) {

        if (
            value === undefined ||
            value === null ||
            value.toString().trim() === ""
        ) {

            throw new Error(`${fieldName} is required.`);

        }

    }

    static requiredFields(data, fields) {

        for (const [key, fieldName] of Object.entries(fields)) {

            this.required(data[key], fieldName);

        }

    }

    static maxLength(value, length, fieldName) {

        if (
            value &&
            value.length > length
        ) {

            throw new Error(
                `${fieldName} must not exceed ${length} characters.`
            );

        }

    }

    static min(value, min, fieldName) {

        if (
            value !== null &&
            value !== undefined &&
            Number(value) < min
        ) {

            throw new Error(
                `${fieldName} must be at least ${min}.`
            );

        }

    }

    static max(value, max, fieldName) {

        if (
            value !== null &&
            value !== undefined &&
            Number(value) > max
        ) {

            throw new Error(
                `${fieldName} must not exceed ${max}.`
            );

        }

    }

    static dateRange(dateFrom, dateTo) {

        if (
            dateFrom &&
            dateTo &&
            dateTo < dateFrom
        ) {

            throw new Error(
                "Date To cannot be earlier than Date From."
            );

        }

    }

    static email(email) {

        if (!email) return;

        const regex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regex.test(email)) {

            throw new Error(
                "Invalid email address."
            );

        }

    }

    static numeric(value, fieldName) {

        if (
            value !== null &&
            value !== undefined &&
            isNaN(value)
        ) {

            throw new Error(
                `${fieldName} must be a number.`
            );

        }

    }

    static boolean(value, fieldName) {

        if (
            value !== 0 &&
            value !== 1 &&
            value !== true &&
            value !== false
        ) {

            throw new Error(
                `${fieldName} must be true or false.`
            );

        }

    }

}

module.exports = Validator;