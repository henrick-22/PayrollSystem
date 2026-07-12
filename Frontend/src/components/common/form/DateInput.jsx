import { Form } from "react-bootstrap";

function DateInput({
    label,
    name,
    value,
    onChange,
    required = false,
    disabled = false,
    error = "",
    size = "md",
    groupClassName = "mb-3",
    min,
    max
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
                type="date"
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                isInvalid={!!error}
                size={size}
                min={min}
                max={max}
            />

            <Form.Control.Feedback type="invalid">
                {error}
            </Form.Control.Feedback>

        </Form.Group>
    );

}

export default DateInput;