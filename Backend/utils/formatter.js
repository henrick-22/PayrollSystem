class Formatter {

    static emptyToNull(value) {

        if (

            value === undefined ||

            value === null ||

            value.toString().trim() === ""

        ) {

            return null;

        }

        return value;

    }

    static trim(value) {

        return value?.trim();

    }

}

module.exports = Formatter;