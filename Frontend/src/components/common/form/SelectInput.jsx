import { Form } from "react-bootstrap";

function SelectInput({
    label,
    name,
    value,
    onChange,
    options = [],
    valueField = "id",
    textField = "name",
    placeholder = "-- Select --",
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

            <Form.Select
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                isInvalid={!!error}
                size={size}
            >
                <option value="">
                    {placeholder}
                </option>

                {options.map(option => (
                    <option
                        key={option[valueField]}
                        value={option[valueField]}
                    >
                        {option[textField]}
                    </option>
                ))}
            </Form.Select>

            <Form.Control.Feedback type="invalid">
                {error}
            </Form.Control.Feedback>

        </Form.Group>
    );
}

export default SelectInput;