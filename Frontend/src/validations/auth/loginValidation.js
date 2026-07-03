import { isRequired } from "../../utils/validation";

export function validateLogin(login) {
    const errors = {};

    if (!isRequired(login.username)) {
        errors.username = "Username is required.";
    }

    if (!isRequired(login.password)) {
        errors.password = "Password is required.";
    }

    return errors;
}