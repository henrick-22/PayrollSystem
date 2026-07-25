import React, { useState } from "react";
import useEmployees from "@/hooks/lookup/useEmployees";
import useDepartments from "@/hooks/lookup/useDepartments";
import usePositions from "@/hooks/lookup/usePositions";
import api from "@/api";

const AuditTrailReport = () => {
    const [selectedModule, setSelectedModule] = useState("employee");
    const [filters, setFilters] = useState({
        dateFrom: "1800-01-01", 
        dateTo: "9999-12-31",   
        subFilterId: "all"
    });

    const employees = useEmployees();
    const departments = useDepartments();
    const positions = usePositions();

    const handleCardSelect = (moduleType) => {
        setSelectedModule(moduleType);
        setFilters({ 
            dateFrom: "1800-01-01", 
            dateTo: "9999-12-31", 
            subFilterId: "all" 
        });
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ 
            ...prev, 
            [name]: value === "" ? (name === "dateFrom" ? "1800-01-01" : "9999-12-31") : value 
        }));
    };

    const renderDynamicFilterField = () => {
        switch (selectedModule) {
            case "employee":
                return (
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Employee</label>
                        <select 
                            className="form-select"
                            name="subFilterId"
                            value={filters.subFilterId}
                            onChange={handleFilterChange}
                        >
                            <option value="all">All Employees</option>
                            {Array.isArray(employees) && employees.map((emp) => (
                                <option key={emp.id || emp._id} value={emp.id || emp._id}>
                                    {emp.first_name && emp.last_name ? `${emp.first_name} ${emp.last_name}` : emp.name || "Unnamed Employee"}
                                </option>
                            ))}
                        </select>
                    </div>
                );
            case "department":
                return (
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Department</label>
                        <select 
                            className="form-select"
                            name="subFilterId"
                            value={filters.subFilterId}
                            onChange={handleFilterChange}
                        >
                            <option value="all">All Departments</option>
                            {Array.isArray(departments) && departments.map((dept) => (
                                <option key={dept.id || dept._id} value={dept.id || dept._id}>
                                    {dept.name || dept.department_name}
                                </option>
                            ))}
                        </select>
                    </div>
                );
            case "position":
                return (
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Position</label>
                        <select 
                            className="form-select"
                            name="subFilterId"
                            value={filters.subFilterId}
                            onChange={handleFilterChange}
                        >
                            <option value="all">All Positions</option>
                            {Array.isArray(positions) && positions.map((pos) => (
                                <option key={pos.id || pos._id} value={pos.id || pos._id}>
                                    {pos.name || pos.position_name}
                                </option>
                            ))}
                        </select>
                    </div>
                );
            default:
                return null;
        }
    };

    const handlePreviewPdf = async () => {
        try {
            const response = await api.get("/reports/audit-trail/employee", {
                params: {
                    dateFrom: filters.dateFrom,
                    dateTo: filters.dateTo,
                    subFilterId: filters.subFilterId
                },
                responseType: "blob",
            });

            const blob = new Blob([response.data], { type: "application/pdf" });
            const fileUrl = window.URL.createObjectURL(blob);

            window.open(fileUrl, "_blank");

        } catch (error) {
            alert("Unauthorized or failed to generate PDF preview.");
        }
    };

    return (
        <div className="container-fluid p-4 d-flex flex-column" style={{ height: "calc(100vh - 90px)" }}>
            
            <div className="flex-shrink-0 mb-3">
                <h3>Audit Trail Report</h3>
            </div>

            <div className="flex-grow-1 overflow-auto pe-2 mb-3">
                <div className="d-flex flex-column gap-3 w-100">
                    
                    <div 
                        className={`card p-3 shadow-sm border w-100 ${selectedModule === 'employee' ? 'border-primary bg-light' : ''}`}
                        onClick={() => handleCardSelect('employee')}
                        style={{ cursor: 'pointer' }}
                    >
                        <h5 className="fw-bold mb-1">Employee</h5>
                        <p className="text-muted small mb-0">
                            View the audit history of employee records, including creation, updates, deletions, and changes made by users.
                        </p>
                    </div>

                    <div 
                        className={`card p-3 shadow-sm border w-100 ${selectedModule === 'department' ? 'border-primary bg-light' : ''}`}
                        onClick={() => handleCardSelect('department')}
                        style={{ cursor: 'pointer' }}
                    >
                        <h5 className="fw-bold mb-1">Department</h5>
                        <p className="text-muted small mb-0">
                            View all audit activities related to department records, including additions, modifications, and deletions.
                        </p>
                    </div>

                    <div 
                        className={`card p-3 shadow-sm border w-100 ${selectedModule === 'position' ? 'border-primary bg-light' : ''}`}
                        onClick={() => handleCardSelect('position')}
                        style={{ cursor: 'pointer' }}
                    >
                        <h5 className="fw-bold mb-1">Position</h5>
                        <p className="text-muted small mb-0">
                            Review the audit trail for position records, including all changes and actions performed by authorized users.
                        </p>
                    </div>

                </div>
            </div>

            <div className="flex-shrink-0 card shadow-sm p-3 bg-white mt-auto border-top">
                <div className="row g-3 align-items-end">
                    <div className="col-md-3">
                        <label className="form-label fw-bold">Date From</label>
                        <input 
                            type="date" 
                            className="form-control" 
                            name="dateFrom"
                            value={filters.dateFrom}
                            onChange={handleFilterChange}
                        />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-bold">Date To</label>
                        <input 
                            type="date" 
                            className="form-control" 
                            name="dateTo"
                            value={filters.dateTo}
                            onChange={handleFilterChange}
                        />
                    </div>

                    {renderDynamicFilterField()}

                    <div className="col-md-2">
                        <button className="btn btn-primary w-100" onClick={handlePreviewPdf}>
                            Preview PDF
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AuditTrailReport;