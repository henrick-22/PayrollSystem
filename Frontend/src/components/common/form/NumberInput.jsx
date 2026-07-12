import { Form } from "react-bootstrap";

function NumberInput({
    label,
    name,
    value,
    onChange,
    placeholder = "",
    required = false,
    disabled = false,
    error = "",
    size = "md",
    groupClassName = "mb-3",
    min,
    max,
    step = "any"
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
                type="number"
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                required={required}
                disabled={disabled}
                isInvalid={!!error}
                size={size}
                min={min}
                max={max}
                step={step}
            />

            <Form.Control.Feedback type="invalid">
                {error}
            </Form.Control.Feedback>

        </Form.Group>
    );

}

export default NumberInput;