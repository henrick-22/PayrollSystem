import { Form } from "react-bootstrap";

function TextArea({

    label,

    name,

    value,

    onChange,

    rows = 4,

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

                as="textarea"

                rows={rows}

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

export default TextArea;