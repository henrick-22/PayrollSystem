import { Form } from "react-bootstrap";

function SelectInput({

    label,

    name,

    value,

    onChange,

    options = [],

    valueField = "id",

    textField = "name",

    required = false,

    disabled = false,

    error = ""

}) {

    return (

        <Form.Group className="mb-3">

            {label && (
                <Form.Label>
                    {label} {required && <span className="text-danger">*</span>}
                </Form.Label>
            )}

            <Form.Select

                name={name}

                value={value}

                onChange={onChange}

                required={required}
                
                disabled={disabled}

                isInvalid={!!error}

            >

                <option value="">

                    -- Select --

                </option>

                {

                    options.map(option => (

                        <option

                            key={option[valueField]}

                            value={option[valueField]}

                        >

                            {option[textField]}

                        </option>

                    ))

                }

            </Form.Select>

            {error && (
                <Form.Control.Feedback type="invalid">
                    {error}
                </Form.Control.Feedback>
            )}

        </Form.Group>

    );

}

export default SelectInput;