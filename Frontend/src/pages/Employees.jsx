import { useEffect, useState } from "react";
import DataTable from "../components/common/DataTable";
import useSearchStore from "../store/useSearchStore";
import { getEmployees } from "../services/employeeService";
import ColumnSelectorModal from "../components/common/ColumnSelectorModal";
function Employees() {

    const [employees, setEmployees] = useState([]);

    const [showColumnModal, setShowColumnModal] = useState(false);
    
    const search = useSearchStore((state) => state.search);

    const [columns, setColumns] = useState([
        {
            header: "Employee No",
            accessor: "employee_no",
            visible: true
        },

        {
            header: "First Name",
            accessor: "first_name",
            visible: true
        },

        {
            header: "Last Name",
            accessor: "last_name",
            visible: true
        },

        {
            header: "Department",
            accessor: "department_name",
            visible: true
        },

        {
            header: "Position",
            accessor: "position_name",
            visible: true
        },

        {
            header: "Status",
            accessor: "status",
            visible: true
        },

        // Hidden by default

        {
            header: "Salary",
            accessor: "salary",
            visible: false
        },

        {
            header: "Birth Date",
            accessor: "birth_date",
            visible: false
        },

        {
            header: "Hire Date",
            accessor: "hire_date",
            visible: false
        },

        {
            header: "Phone Number",
            accessor: "phone_number",
            visible: false
        },

        {
            header: "Address",
            accessor: "address",
            visible: false
        },

        {
            header: "Email",
            accessor: "email",
            visible: false
        }

    ]);

    useEffect(() => {

        loadEmployees();

    }, []);

    const loadEmployees = async () => {

        try {

            const response = await getEmployees();

            setEmployees(response.data);

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h3 className="mb-0">
                    Employees
                </h3>

                <button
                    className="btn btn-outline-primary"
                    onClick={() => setShowColumnModal(true)}
                >
                    Customize Columns
                </button>

            </div>

            <ColumnSelectorModal
                show={showColumnModal}
                onClose={() => setShowColumnModal(false)}
                columns={columns}
                setColumns={setColumns}
            />

            <DataTable
                columns={columns}
                data={employees}
            />

        </div>

    );

}

export default Employees;