import { Form } from "react-bootstrap";

function TextInput({
    label,
    type = "text",
    name,
    value,
    onChange,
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
                type={type}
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

export default TextInput;