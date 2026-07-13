import { useState, useEffect } from "react";
import {
    useNavigate,
    useParams,
    useSearchParams,
    useBlocker
} from "react-router-dom";

import {
    getDepartmentById,
    createDepartment,
    updateDepartment,
    deleteDepartment
} from "@/services/humanresources/departmentService";

import { showAlert } from "@/utils/alert";

function DepartmentForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [searchParams] = useSearchParams();

    const mode = searchParams.get("mode") || (id ? "view" : "add");
    const readOnly = mode === "view";

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [department, setDepartment] = useState({
        name: "",
        active: 1
    });

    const [errors, setErrors] = useState({});

    const blocker = useBlocker(() => {
        if (isSubmitting) return false;
        return mode === "add" || mode === "edit";
    });

    useEffect(() => {
        if (blocker.state === "blocked") {
            showAlert.confirmDelete(
                "Unsaved Changes",
                "You have unsaved changes. Are you sure you want to leave this page?"
            ).then((result) => {
                if (result.isConfirmed) {
                    blocker.proceed();
                } else {
                    blocker.reset();
                }
            });
        }
    }, [blocker]);

    useEffect(() => {
        if (!id) return;
        loadDepartment();
    }, [id]);

    const loadDepartment = async () => {
        try {
            const response = await getDepartmentById(id);
            setDepartment(response.data.data);
        } catch (error) {
            console.error(error);
            showAlert.error(
                error.response?.data?.message || "Unable to load department."
            );
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setDepartment((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? (checked ? 1 : 0)
                    : value
        }));

        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const handleSave = async () => {
        if (!department.name.trim()) {
            setErrors({
                name: "Department name is required."
            });
            return;
        }

        try {
            setIsSubmitting(true);

            if (mode === "edit") {
                await updateDepartment(id, department);
                await loadDepartment();
                await showAlert.success("Department updated successfully.");
                navigate(`/departments/${id}?mode=view`);
            } else {
                const response = await createDepartment(department);

                await showAlert.success("Department saved successfully.");

                navigate(
                    `/departments/${response.data.data.id}?mode=view`
                );
            }
        } catch (error) {
            setIsSubmitting(false);

            console.error(error);

            showAlert.error(
                error.response?.data?.message ||
                "Unable to save department."
            );
        }
    };

    const handleDelete = async () => {
        const result = await showAlert.confirmDelete(
            "Are you sure?",
            "You won't be able to revert this!"
        );

        if (result.isConfirmed) {
            try {
                setIsSubmitting(true);

                await deleteDepartment(id);

                await showAlert.success(
                    "Department has been deleted."
                );

                navigate("/departments");
            } catch (error) {
                setIsSubmitting(false);

                console.error(error);

                showAlert.error(
                    error.response?.data?.message ||
                    "Unable to delete department."
                );
            }
        }
    };

    const renderActionButtons = () => {
        if (mode === "view") {
            return (
                <>
                    <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => navigate("/departments")}
                    >
                        Back to List
                    </button>

                    <button
                        className="btn btn-warning btn-sm"
                        onClick={() =>
                            navigate(`/departments/${id}?mode=edit`)
                        }
                    >
                        Edit
                    </button>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </>
            );
        }

        if (mode === "edit") {
            return (
                <>
                    <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => {
                            loadDepartment();
                            navigate(`/departments/${id}?mode=view`);
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn btn-primary btn-sm"
                        onClick={handleSave}
                    >
                        Save Changes
                    </button>
                </>
            );
        }

        return (
            <>
                <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => navigate("/departments")}
                >
                    Cancel
                </button>

                <button
                    className="btn btn-success btn-sm"
                    onClick={handleSave}
                >
                    Save Department
                </button>
            </>
        );
    };

    return (
        <div className="container-fluid py-3">
            <div className="card shadow-sm">

                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">

                    <h4 className="mb-0 fw-semibold">
                        {mode === "add"
                            ? "Add New Department"
                            : mode === "edit"
                            ? "Edit Department"
                            : "Department"}
                    </h4>

                    <div className="d-flex gap-2">
                        {renderActionButtons()}
                    </div>

                </div>

                <div className="card-body">

                    <div className="mb-3">

                        <label className="form-label">
                            Department Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            className={`form-control ${
                                errors.name ? "is-invalid" : ""
                            }`}
                            value={department.name}
                            onChange={handleChange}
                            readOnly={readOnly}
                        />

                        {errors.name && (
                            <div className="invalid-feedback">
                                {errors.name}
                            </div>
                        )}

                    </div>

                    <div className="form-check">

                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="active"
                            name="active"
                            checked={department.active === 1}
                            onChange={handleChange}
                            disabled={readOnly}
                        />

                        <label
                            className="form-check-label"
                            htmlFor="active"
                        >
                            Active
                        </label>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default DepartmentForm;