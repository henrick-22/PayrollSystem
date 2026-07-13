import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams, useBlocker } from "react-router-dom";

// Validations
import { validateEmployee } from "@/validations/hr/employeeValidation";

// Services & Helpers
import { createEmployee, getEmployeeById, updateEmployee, deleteEmployee } from "@/services/humanresources/employeeTabs";
import { toDateInput } from "@/utils/date";
import { showAlert } from "@/utils/alert";

// Custom Lookup Hooks
import useDepartments from "@/hooks/lookup/useDepartments";
import usePositions from "@/hooks/lookup/usePositions";
import useGenders from "@/hooks/lookup/useGenders";

// LOCAL IMPORTS
import EmployeeInformation from "./EmployeeInformation";
import EmployeeWorkHistory from "./tabs/workHistory/EmployeeWorkHistory";

const TABS = [
  { key: "workHistory", label: "Work History" },
  { key: "education", label: "Education" },
  { key: "family", label: "Family" },
  { key: "government", label: "Government" },
  { key: "documents", label: "Documents" },
];

function EmployeeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const mode = searchParams.get("mode") || (id ? "view" : "add");
  const readOnly = mode === "view";

  const [activeTab, setActiveTab] = useState("workHistory");
  const departments = useDepartments();
  const positions = usePositions();
  const genders = useGenders();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [employee, setEmployee] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    birth_date: "",
    hire_date: "",
    separation_date: "",
    salary: "",
    address: "",
    department_id: "",
    position_id: "",
    gender_id: "",
    active: true,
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

  const loadEmployee = async () => {
    try {
      const response = await getEmployeeById(id);
      const data = response.data.data;

      setEmployee({
        ...data,
        birth_date: toDateInput(data.birth_date),
        hire_date: toDateInput(data.hire_date),
        separation_date: toDateInput(data.separation_date),
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!id) return;
    loadEmployee();
  }, [id]);

  const handleSave = async () => {
    const validationErrors = validateEmployee(employee);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      if (mode === "edit") {
        await updateEmployee(id, employee);
        await loadEmployee();
        await showAlert.success("Employee updated successfully.");
        navigate(`/employees/${id}?mode=view`);
      } else {
        const response = await createEmployee(employee);
        const newId = response.data.data.employeeId;
        await showAlert.success("Employee saved successfully.");
        navigate(`/employees/${newId}?mode=view`);
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error(error);
      showAlert.error(error.response?.data?.message || "Unable to save employee.");
    }
  };

  const handleDelete = async () => {
    const result = await showAlert.confirmDelete("Are you sure?", "You won't be able to revert this!");

    if (result.isConfirmed) {
      try {
        setIsSubmitting(true);
        await deleteEmployee(id);
        await showAlert.success("Employee has been deleted.");
        navigate("/employees");
      } catch (error) {
        setIsSubmitting(false);
        console.error(error);
        showAlert.error(error.response?.data?.message || "Unable to delete employee.");
      }
    }
  };

  const renderActionButtons = () => {
    if (mode === "view") {
      return (
        <>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/employees")}>
            Back to List
          </button>
          <button className="btn btn-warning btn-sm" onClick={() => navigate(`/employees/${id}?mode=edit`)}>
            Edit
          </button>
          <button className="btn btn-danger btn-sm" onClick={handleDelete}>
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
              loadEmployee();
              navigate(`/employees/${id}?mode=view`);
            }}
          >
            Cancel
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleSave}>
            Save Changes
          </button>
        </>
      );
    }

    return (
      <>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/employees")}>
          Cancel
        </button>
        <button className="btn btn-success btn-sm" onClick={handleSave}>
          Save Employee
        </button>
      </>
    );
  };

  return (
    <div className="container-fluid py-3">
      <div className="card shadow-sm">
        
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h4 className="mb-0 fw-semibold">
            {mode === "add" ? "Add New Employee" : mode === "edit" ? "Edit Employee" : "Employee Profile"}
          </h4>

          <div className="d-flex gap-2">
            {renderActionButtons()}
          </div>
        </div>

        <div className="card-body">
          <EmployeeInformation
            employee={employee}
            setEmployee={setEmployee}
            departments={departments}
            positions={positions}
            genders={genders}
            errors={errors}
            setErrors={setErrors}
            readOnly={readOnly}
          />

          <hr className="my-4" />

          <ul className="nav nav-tabs">
            {TABS.map((tab) => (
              <li key={tab.key} className="nav-item">
                <button
                  className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
                  disabled={!id}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="border border-top-0 p-4 bg-light rounded-bottom">
            {!id ? (
              <div className="text-center text-muted py-3">
                Save the employee first to enable the tabs.
              </div>
            ) : (
              <>
                {activeTab === "workHistory" && <EmployeeWorkHistory employeeId={id} readOnly={readOnly} />}
                
                {activeTab !== "workHistory" && (
                  <div className="text-center text-muted py-4">
                    <i>{TABS.find(t => t.key === activeTab)?.label} section is under construction.</i>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;