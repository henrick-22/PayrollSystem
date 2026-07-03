import { useState } from "react";

function EmployeeInformation({ 
    employee, 
    setEmployee, 
    departments = [], 
    positions = [], 
    genders = [], 
    errors,
    setErrors,
    readOnly = false,    
}) {

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        setEmployee(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    // Helper para sa Input field para maiwasan ang paulit-ulit na markup
    const renderInput = (label, name, type = "text", placeholder = "", colClass = "col-md-3 col-sm-6") => (
        <div className={`${colClass} mb-1`}>
            <label className="form-label form-label-sm fw-bold mb-1 small">{label}</label>
            <input
                type={type}
                className={`form-control form-control-sm ${errors[name] ? "is-invalid" : ""}`}
                name={name}
                value={employee[name] || ""}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={readOnly}
                style={{ height: "30px", fontSize: "0.85rem", padding: "2px 8px" }}
            />
            {errors[name] && <div className="invalid-feedback small">{errors[name]}</div>}
        </div>
    );

    // Helper para sa Select dropdown field
    const renderSelect = (label, name, options = [], colClass = "col-md-3 col-sm-6") => (
        <div className={`${colClass} mb-1`}>
            <label className="form-label form-label-sm fw-bold mb-1 small">{label}</label>
            <select
                className={`form-select form-select-sm ${errors[name] ? "is-invalid" : ""}`}
                name={name}
                value={employee[name] || ""}
                onChange={handleChange}
                disabled={readOnly}
                style={{ height: "30px", fontSize: "0.85rem", padding: "2px 8px" }}
            >
                <option value="">Select {label}</option>
                {options.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
            </select>
            {errors[name] && <div className="invalid-feedback small">{errors[name]}</div>}
        </div>
    );

    return (
        <form className="row g-2 align-items-center">
            
            {/* Row 1: Name & Active */}
            {renderInput("First Name", "first_name", "text", "", "col-md-5 col-sm-5")}
            {renderInput("Last Name", "last_name", "text", "", "col-md-5 col-sm-5")}

            <div className="col-md-2 col-sm-2 mb-1 d-flex align-items-end pb-1 pt-3">
                <div className="form-check mb-0">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        name="active"
                        id="activeCheckbox"
                        checked={!!employee.active}
                        onChange={handleChange}
                        disabled={readOnly}
                    />
                    <label className="form-check-label small fw-bold" htmlFor="activeCheckbox">
                        Active
                    </label>
                </div>
            </div>

            {/* Row 2: Demographics */}
            {renderSelect("Gender", "gender_id", genders)}
            {renderInput("Birth Date", "birth_date", "date")}
            {renderInput("Salary", "salary", "number", "0.00")}

            {/* Row 3: Contact Details */}
            {renderInput("Email Address", "email", "email", "name@company.com", "col-md-4 col-sm-6")}
            {renderInput("Phone Number", "phone_number", "text", "", "col-md-4 col-sm-6")}

            {/* Row 4: Employment Details */}
            {renderSelect("Department", "department_id", departments)}
            {renderSelect("Position", "position_id", positions)}
            {renderInput("Hire Date", "hire_date", "date")}
            {renderInput("Separation Date", "separation_date", "date")}

            {/* Row 5: Address */}
            <div className="col-12 mt-2">
                <label className="form-label form-label-sm fw-bold mb-1 small">Address</label>
                <textarea
                    className="form-control"
                    style={{ fontSize: "0.85rem", padding: "4px 8px" }}
                    name="address"
                    rows="2"
                    value={employee.address || ""}
                    onChange={handleChange}
                    disabled={readOnly}
                />
            </div>
        </form>
    );
}

export default EmployeeInformation;