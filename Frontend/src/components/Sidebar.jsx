import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    House,
    People,
    CalendarCheck,
    CashStack,
    FileBarGraph,
    Gear,
    ChevronDown,
    ChevronRight,
    List
} from "react-bootstrap-icons";

import "../styles/sidebar.css";

function Sidebar({ collapsed, setCollapsed }) {

    const [openHR, setOpenHR] = useState(false);
    const [openAttendance, setOpenAttendance] = useState(false);
    const [openPayroll, setOpenPayroll] = useState(false);
    const [openReports, setOpenReports] = useState(false);
    const [openAdmin, setOpenAdmin] = useState(false);

    const navigate = useNavigate();

    return (

        <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

            <div className="sidebar-header">

                <h3 className="logo">
                    Payroll System
                </h3>

                <button
                    className="toggle-btn"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <List />
                </button>

            </div>

            <ul>

                <li
                    className="menu-item"
                    onClick={() => navigate("/dashboard")}
                >
                    Dashboard
                </li>

                <hr />

                <small>HUMAN RESOURCE</small>

                <li
                    className="menu-item"
                    onClick={() => setOpenHR(!openHR)}
                >
                    <People className="me-2" />

                    Human Resource

                    <span className="float-end">
                        {openHR ? <ChevronDown /> : <ChevronRight />}
                    </span>
                </li>

                {openHR && (

                    <ul className="submenu">

                        <li
                            onClick={() => navigate("/employees")}
                        >
                            Employees
                        </li>

                        <li>Departments</li>

                        <li>Positions</li>

                    </ul>

                )}

                <hr />

                <small>ATTENDANCE</small>

                <li
                    className="menu-item"
                    onClick={() => setOpenAttendance(!openAttendance)}
                >
                    <CalendarCheck className="me-2" />

                    Attendance

                    <span className="float-end">
                        {openAttendance ? <ChevronDown /> : <ChevronRight />}
                    </span>
                </li>

                {openAttendance && (

                    <ul className="submenu">

                        <li>Daily Attendance</li>

                        <li>Leave</li>

                        <li>Overtime</li>

                    </ul>

                )}

                <hr />

                <small>PAYROLL</small>

                <li
                    className="menu-item"
                    onClick={() => setOpenPayroll(!openPayroll)}
                >
                    <CashStack className="me-2" />

                    Payroll

                    <span className="float-end">
                        {openPayroll ? <ChevronDown /> : <ChevronRight />}
                    </span>
                </li>

                {openPayroll && (

                    <ul className="submenu">

                        <li>Payroll Process</li>

                        <li>Payslips</li>

                    </ul>

                )}

                <hr />

                <small>REPORTS</small>

                <li
                    className="menu-item"
                    onClick={() => setOpenReports(!openReports)}
                >
                    <FileBarGraph className="me-2" />

                    Reports

                    <span className="float-end">
                        {openReports ? <ChevronDown /> : <ChevronRight />}
                    </span>
                </li>

                {openReports && (

                    <ul className="submenu">

                        <li>Attendance Report</li>

                        <li>Payroll Report</li>

                    </ul>

                )}

                <hr />

                <small>ADMINISTRATION</small>

                <li
                    className="menu-item"
                    onClick={() => setOpenAdmin(!openAdmin)}
                >
                    <Gear className="me-2" />

                    Administration

                    <span className="float-end">
                        {openAdmin ? <ChevronDown /> : <ChevronRight />}
                    </span>
                </li>

                {openAdmin && (

                    <ul className="submenu">

                        <li>Users</li>

                        <li>Roles</li>

                        <li>Settings</li>

                    </ul>

                )}

            </ul>

        </div>

    );

}

export default Sidebar;