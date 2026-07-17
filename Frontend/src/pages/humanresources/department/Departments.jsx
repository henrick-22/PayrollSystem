import { useEffect, useMemo, useState } from "react";
import { useOutletContext, useNavigate, useLocation } from "react-router-dom";

// UI Components
import DataTable from "@/components/common/table/DataTable";
import ColumnVisibilityModal from "@/components/common/column/ColumnVisibilityModal";

// Services
import {
    getDepartments,
    deleteDepartment
} from "@/services/humanresources/departmentService";

import { showAlert } from "@/utils/alert";

function Departments() {
    const [departments, setDepartments] = useState([]);
    const { search } = useOutletContext();
    const navigate = useNavigate();
    const location = useLocation();

    const [showColumnModal, setShowColumnModal] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const columnKey = `department_columns_${user?.id}`;

    const defaultColumns = [
        {
            header: "ID",
            accessor: "id",
            visible: false
        },
        {
            header: "Department",
            accessor: "name",
            visible: true
        },
        {
            header: "Active",
            accessor: "active",
            visible: true
        }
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
    }, [columns, columnKey, user?.id]);

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        try {
            const response = await getDepartments();
            setDepartments(response.data.data);
        } catch (error) {
            console.error(error);
            showAlert.error(
                error.response?.data?.message || "Unable to fetch departments."
            );
        }
    };

    const filteredDepartments = useMemo(() => {
        if (!location.pathname.includes("/departments")) return departments;

        if (!search) return departments;

        const keyword = search.toLowerCase();

        return departments.filter(department =>
            (department.id?.toString() || "").includes(keyword) ||
            (department.name?.toLowerCase() || "").includes(keyword)
        );
    }, [departments, search, location.pathname]);

    const handleView = (row) => {
        navigate(`/departments/${row.id}?mode=view`);
    };

    const handleEdit = (row) => {
        navigate(`/departments/${row.id}?mode=edit`);
    };

    const handleDelete = async (rowOrId) => {
        const id = typeof rowOrId === "object" ? rowOrId.id : rowOrId;

        const result = await showAlert.confirmDelete(
            "Delete Department?",
            "You won't be able to revert this action!"
        );

        if (result.isConfirmed) {
            try {
                await deleteDepartment(id);
                await showAlert.success("Department has been deleted.");
                loadDepartments();
            } catch (error) {
                console.error(error);
                showAlert.error(
                    error.response?.data?.message ||
                    "Unable to delete department."
                );
            }
        }
    };

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Departments</h3>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => setShowColumnModal(true)}
                    >
                        Customize Columns
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/departments/new")}
                    >
                        Add Department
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
                data={filteredDepartments}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Departments;