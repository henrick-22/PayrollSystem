import { useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

// UI Components
import DataTable from "@/components/common/table/DataTable.jsx";
import ColumnVisibilityModal from "@/components/common/column/ColumnVisibilityModal.jsx";

// Services at Utilities
import { getEmployees, deleteEmployee } from "@/services/humanresources/employeeTabs";
import { showAlert } from "@/utils/alert";

function Employees() {
    const [employees, setEmployees] = useState([]);
    const { search } = useOutletContext();
    const navigate = useNavigate();

    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);

    const [showColumnModal, setShowColumnModal] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const columnKey = `employee_columns_${user?.id}`;

    const defaultColumns = [
        { header: "ID", accessor: "id", visible: false },
        { header: "First Name", accessor: "first_name", visible: true },
        { header: "Last Name", accessor: "last_name", visible: true },
        { header: "Department", accessor: "department", visible: true },
        { header: "Position", accessor: "position", visible: true },
        { header: "Gender", accessor: "gender", visible: true },
        { header: "Active", accessor: "active", visible: false },            
        { header: "Salary", accessor: "salary", visible: false },
        { header: "Birth Date", accessor: "birth_date", visible: false },
        { header: "Hire Date", accessor: "hire_date", visible: false },
        { header: "Separation Date", accessor: "separation_date", visible: false },
        { header: "Phone Number", accessor: "phone_number", visible: false },
        { header: "Email", accessor: "email", visible: false },
        { header: "Address", accessor: "address", visible: false },
        { header: "Emergency Contact Name", accessor: "emergency_contact_name", visible: false },
        { header: "Emergency Contact Number", accessor: "emergency_contact_number", visible: false }
    ];

    const [columns, setColumns] = useState(() => {
        const saved = localStorage.getItem(columnKey);
        if (!saved) return defaultColumns;

        const parsedSaved = JSON.parse(saved);
        
        return defaultColumns.map(def => {
            const found = parsedSaved.find(s => s.accessor === def.accessor);
            return found ? { ...found, header: def.header } : def;
        });
    });

    useEffect(() => {
        if (!user?.id) return;
        localStorage.setItem(columnKey, JSON.stringify(columns));
    }, [columns]);

    useEffect(() => {
        loadEmployees();
    }, [page, search]);

    const loadEmployees = async () => {
        try {
            const response = await getEmployees(page, pageSize, search);

            setEmployees(response.data.data);
            setTotalPages(response.data.pagination.totalPages);

        } catch (error) {
            console.error(error);
            showAlert.error(error.response?.data?.message || "Unable to fetch employees.");
        }
    };

    const handleView = (row) => {
        navigate(`/employees/${row.id}?mode=view`);
    };

    const handleEdit = (row) => {
        navigate(`/employees/${row.id}?mode=edit`);
    };

    const handleDelete = async (rowOrId) => {
        const id = typeof rowOrId === "object" ? rowOrId.id : rowOrId;

        const result = await showAlert.confirmDelete(
            "Delete Employee?",
            "You won't be able to revert this action!"
        );

        if (result.isConfirmed) {
            try {
                await deleteEmployee(id);
                await showAlert.success("Employee has been deleted.");
                loadEmployees();
            } catch (error) {
                console.error(error);
                showAlert.error(error.response?.data?.message || "Unable to delete employee.");
            }
        }
    };

    return (
        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Employees</h3>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => setShowColumnModal(true)}
                    >
                        Customize Columns
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/employees/new")}
                    >
                        Add Employee
                    </button>
                </div>
            </div>

            <ColumnVisibilityModal
                show={showColumnModal}
                onClose={() => setShowColumnModal(false)}
                columns={columns}
                setColumns={setColumns}
            />

            <DataTable
                columns={columns}
                data={employees}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <div className="d-flex justify-content-between align-items-center mt-3">

                <button
                    className="btn btn-outline-primary"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    className="btn btn-outline-primary"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default Employees;