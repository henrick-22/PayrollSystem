import { Form } from "react-bootstrap";

function DateInput({

    label,

    name,

    value,

    onChange,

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

            <Form.Control

                type="date"

                name={name}

                value={value}

                onChange={onChange}

                required={required}

                disabled={disabled}

                isInvalid={!!error}
            />

            {error && (
                <Form.Control.Feedback type="invalid">
                    {error}
                </Form.Control.Feedback>
            )}

        </Form.Group>

    );

}

export default DateInput;