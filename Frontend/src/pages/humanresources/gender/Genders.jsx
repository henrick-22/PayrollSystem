import { useEffect, useMemo, useState } from "react";
import { useOutletContext, useNavigate, useLocation } from "react-router-dom";

import DataTable from "@/components/common/table/DataTable";
import ColumnVisibilityModal from "@/components/common/column/ColumnVisibilityModal";

import {
    getGenders,
    deleteGender
} from "@/services/humanresources/genderService";

import { showAlert } from "@/utils/alert";

function Genders() {
    const [genders, setGenders] = useState([]);
    const { search } = useOutletContext();
    const navigate = useNavigate();
    const location = useLocation();

    const [showColumnModal, setShowColumnModal] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const columnKey = `gender_columns_${user?.id}`;

    const defaultColumns = [
        {
            header: "ID",
            accessor: "id",
            visible: false
        },
        {
            header: "Gender",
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
        loadGenders();
    }, []);

    const loadGenders = async () => {
        try {
            const response = await getGenders();
            setGenders(response.data.data);
        } catch (error) {
            console.error(error);
            showAlert.error(
                error.response?.data?.message || "Unable to fetch genders."
            );
        }
    };

    const filteredGenders = useMemo(() => {
        if (!location.pathname.includes("/genders")) return genders;
        if (!search) return genders;

        const keyword = search.toLowerCase();

        return genders.filter(gender =>
            (gender.id?.toString() || "").includes(keyword) ||
            (gender.name?.toLowerCase() || "").includes(keyword)
        );
    }, [genders, search, location.pathname]);

    const handleView = (row) => {
        navigate(`/genders/${row.id}?mode=view`);
    };

    const handleEdit = (row) => {
        navigate(`/genders/${row.id}?mode=edit`);
    };

    const handleDelete = async (rowOrId) => {
        const id = typeof rowOrId === "object" ? rowOrId.id : rowOrId;

        const result = await showAlert.confirmDelete(
            "Delete Gender?",
            "You won't be able to revert this action!"
        );

        if (result.isConfirmed) {
            try {
                await deleteGender(id);
                await showAlert.success("Gender has been deleted.");
                loadGenders();
            } catch (error) {
                console.error(error);
                showAlert.error(
                    error.response?.data?.message ||
                    "Unable to delete gender."
                );
            }
        }
    };

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Genders</h3>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => setShowColumnModal(true)}
                    >
                        Customize Columns
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/genders/new")}
                    >
                        Add Gender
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
                data={filteredGenders}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Genders;