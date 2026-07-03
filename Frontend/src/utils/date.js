export const toDateInput = (date) => {

    if (!date) return "";

    return date.substring(0, 10);

};