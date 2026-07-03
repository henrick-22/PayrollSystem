import {
    isRequired,
    isEmail,
    isPositive
} from "@/utils/validation";

export const validateEmployee = (employee) => {

    const errors = {};

    if (!isRequired(employee.first_name)) {
        errors.first_name = "First Name is required.";
    }

    if (!isRequired(employee.last_name)) {
        errors.last_name = "Last Name is required.";
    }

    if (!isRequired(employee.birth_date)) {
        errors.birth_date = "Birth Date is required.";
    }

    if (!isRequired(employee.gender_id)) {
        errors.gender_id = "Gender is required.";
    }

    if (!isRequired(employee.salary)) {
        errors.salary = "Salary is required.";
    } else if (!isPositive(employee.salary)) {
        errors.salary = "Salary must be greater than zero.";
    }

    if (!isRequired(employee.email)) {
        errors.email = "Email is required.";
    } else if (!isEmail(employee.email)) {
        errors.email = "Please enter a valid email address.";
    }

    return errors;
};