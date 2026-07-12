import { Form } from "react-bootstrap";

function TextArea({
    label,
    name,
    value,
    onChange,
    rows = 4,
    placeholder = "",
    required = false,
    disabled = false,
    error = "",
    size = "md",
    groupClassName = "mb-3"
}) {
    return (
        <Form.Group className={groupClassName}>

            {label && (
                <Form.Label>
                    {label}
                    {required && <span className="text-danger"> *</span>}
                </Form.Label>
            )}

            <Form.Control
                as="textarea"
                rows={rows}
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                required={required}
                disabled={disabled}
                isInvalid={!!error}
                size={size}
            />

            <Form.Control.Feedback type="invalid">
                {error}
            </Form.Control.Feedback>

        </Form.Group>
    );
}

export default TextArea;