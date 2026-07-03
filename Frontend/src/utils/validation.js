export const isRequired = (value) => {
    return value !== null &&
        value !== undefined &&
        String(value).trim() !== "";
};

export const isEmail = (value) => {
    return /^\S+@\S+\.\S+$/.test(value);
};

export const minLength = (value, length) => {
    return String(value).trim().length >= length;
};

export const maxLength = (value, length) => {
    return String(value).trim().length <= length;
};

export const isNumber = (value) => {
    return !isNaN(value);
};

export const isPositive = (value) => {
    return Number(value) > 0;
};

export const isPhoneNumber = (value) => {
    return /^[0-9+\-\s()]+$/.test(value);
};