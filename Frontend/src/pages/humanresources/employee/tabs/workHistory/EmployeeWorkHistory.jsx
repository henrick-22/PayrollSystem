import { useEffect, useState } from "react";

import DataTable from "@/components/common/table/DataTable";
import FormModal from "@/components/common/modal/FormModal";

import { getWorkHistory, createWorkHistory, updateWorkHistory, deleteWorkHistory } from "@/services/humanresources/employeeTabs";

import WorkHistoryForm from "./WorkHistoryForm";

import { toDateInput } from "@/utils/date";
import { showAlert } from "@/utils/alert";

const INITIAL_WORK_HISTORY = {
    company_name: "",
    position: "",
    date_from: "",
    date_to: "",
    salary: "",
    responsibilities: "",
    reason_for_leaving: ""
};

const columns = [
    { header: "Company", accessor: "company_name", visible: true },
    { header: "Position", accessor: "position", visible: true },
    { header: "Date From", accessor: "date_from", visible: true },
    { header: "Date To", accessor: "date_to", visible: true },
    { header: "Salary", accessor: "salary", visible: true }
];

function EmployeeWorkHistory({ employeeId }) {
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [mode, setMode] = useState("add");
    const [selectedId, setSelectedId] = useState(null);
    const [workHistoryList, setWorkHistoryList] = useState([]);
    const [workHistoryForm, setWorkHistoryForm] = useState(INITIAL_WORK_HISTORY);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (employeeId) loadWorkHistory();
    }, [employeeId]);

    const loadWorkHistory = async () => {
        try {
            const response = await getWorkHistory(employeeId);
            setWorkHistoryList(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const resetForm = () => {
        setMode("add");
        setSelectedId(null);
        setWorkHistoryForm(INITIAL_WORK_HISTORY);
        setErrors({});
    };

    const handleCloseModal = () => {
        setShowModal(false);
        resetForm();
    };

    const populateForm = (row) => {
        setWorkHistoryForm({
            company_name: row.company_name,
            position: row.position,
            date_from: toDateInput(row.date_from),
            date_to: toDateInput(row.date_to),
            salary: row.salary,
            responsibilities: row.responsibilities,
            reason_for_leaving: row.reason_for_leaving
        });
        setSelectedId(row.id);
        setErrors({});
    };

    const handleView = (row) => {
        populateForm(row);
        setMode("view");
        setShowModal(true);
    };

    const handleEdit = (row) => {
        populateForm(row);
        setMode("edit");
        setShowModal(true);
    };

    const handleOpenAddModal = () => {
        resetForm();
        setShowModal(true);
    };

    const validateForm = () => {
        let tempErrors = {};

        if (!workHistoryForm.company_name?.trim()) tempErrors.company_name = "Company Name is required.";
        if (!workHistoryForm.position?.trim()) tempErrors.position = "Position is required.";
        if (!workHistoryForm.date_from) tempErrors.date_from = "Date From is required.";

        if (workHistoryForm.date_from && workHistoryForm.date_to) {
            if (new Date(workHistoryForm.date_from) > new Date(workHistoryForm.date_to)) {
                tempErrors.date_to = "Date To must be equal or later than Date From.";
            }
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            if (mode === "edit") {
                await updateWorkHistory(employeeId, selectedId, workHistoryForm);
                await showAlert.success("Work History updated successfully.");
            } else {
                await createWorkHistory(employeeId, workHistoryForm);
                await showAlert.success("Work History added successfully.");
            }

            handleCloseModal();
            loadWorkHistory();
        } catch (error) {
            console.error(error);
            showAlert.error(error.response?.data?.message || error.message || "Unable to save.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await showAlert.confirmDelete("Delete Work History?", "This action cannot be undone.");
        if (!result.isConfirmed) return;

        try {
            await deleteWorkHistory(employeeId, id);
            await showAlert.success("Work History deleted successfully.");
            loadWorkHistory();
        } catch (error) {
            console.error(error);
            showAlert.error(error.response?.data?.message || "Unable to delete.");
        }
    };

    const modalTitles = {
        add: "Add Work History",
        edit: "Edit Work History",
        view: "View Work History"
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Work History</h5>
                <button className="btn btn-primary btn-sm" onClick={handleOpenAddModal}>
                    Add Work History
                </button>
            </div>

            <DataTable
                columns={columns}
                data={workHistoryList}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <FormModal
                show={showModal}
                onClose={handleCloseModal}
                onSave={handleSave}
                title={modalTitles[mode]}
                saveText={mode === "edit" ? "Update" : "Save"}
                hideSave={mode === "view"}
                loading={loading}
            >
                <WorkHistoryForm
                    workHistory={workHistoryForm}
                    setWorkHistory={setWorkHistoryForm}
                    errors={errors}
                    setErrors={setErrors}
                    readOnly={mode === "view"}
                />
            </FormModal>
        </div>
    );
}

export default EmployeeWorkHistory;