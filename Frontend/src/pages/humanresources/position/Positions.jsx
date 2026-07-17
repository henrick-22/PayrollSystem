import { useEffect, useMemo, useState } from "react";
import { useOutletContext, useNavigate, useLocation } from "react-router-dom";

// UI Components
import DataTable from "@/components/common/table/DataTable";
import ColumnVisibilityModal from "@/components/common/column/ColumnVisibilityModal";

// Services
import {
    getPositions,
    deletePosition
} from "@/services/humanresources/positionService";

import { showAlert } from "@/utils/alert";

function Positions() {
    const [positions, setPositions] = useState([]);
    const { search } = useOutletContext();
    const navigate = useNavigate();
    const location = useLocation();
    const [showColumnModal, setShowColumnModal] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const columnKey = `position_columns_${user?.id}`;

    const defaultColumns = [
        {
            header: "ID",
            accessor: "id",
            visible: false
        },
        {
            header: "Position",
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
        loadPositions();
    }, []);

    const loadPositions = async () => {
        try {
            const response = await getPositions();
            setPositions(response.data.data);
        } catch (error) {
            console.error(error);
            showAlert.error(
                error.response?.data?.message || "Unable to fetch positions."
            );
        }
    };

    const filteredPositions = useMemo(() => {
        if (!location.pathname.includes("/positions")) return positions;

        if (!search) return positions;

        const keyword = search.toLowerCase();

        return positions.filter(position =>
            (position.id?.toString() || "").includes(keyword) ||
            (position.name?.toLowerCase() || "").includes(keyword)
        );
    }, [positions, search, location.pathname]);
    const handleView = (row) => {
        navigate(`/positions/${row.id}?mode=view`);
    };

    const handleEdit = (row) => {
        navigate(`/positions/${row.id}?mode=edit`);
    };

    const handleDelete = async (rowOrId) => {
        const id = typeof rowOrId === "object" ? rowOrId.id : rowOrId;

        const result = await showAlert.confirmDelete(
            "Delete Position?",
            "You won't be able to revert this action!"
        );

        if (result.isConfirmed) {
            try {
                await deletePosition(id);
                await showAlert.success("Position has been deleted.");
                loadPositions();
            } catch (error) {
                console.error(error);
                showAlert.error(
                    error.response?.data?.message ||
                    "Unable to delete position."
                );
            }
        }
    };

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Positions</h3>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => setShowColumnModal(true)}
                    >
                        Customize Columns
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/positions/new")}
                    >
                        Add Position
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
                data={filteredPositions}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Positions;