import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SidebarMenu from "./SidebarMenu";
// 1. I-import ang SidebarMenuItem component dito
import SidebarMenuItem from "./SidebarMenuItem"; 

import {
  People,
  CalendarCheck,
  CashStack,
  FileBarGraph,
  Gear,
  List
} from "react-bootstrap-icons";

import "@/styles/sidebar.css";

function Sidebar({ collapsed, setCollapsed }) {
  const navigate = useNavigate();
  const [openSubmenu, setOpenSubmenu] = useState("");

  const toggleSubmenu = (menu) => {
    setOpenSubmenu(openSubmenu === menu ? "" : menu);
  };

  return (
    <div
      className={`d-flex flex-column flex-shrink-0 p-3 text-white bg-dark sidebar ${
        collapsed ? "collapsed" : ""
      }`}
    >
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3 mb-md-0 me-md-auto text-white text-decoration-none w-100">
        {!collapsed && (
          <span className="fs-5 fw-semibold px-2">
            PayFlow
          </span>
        )}

        <button
          className="btn text-white p-1 border-0 shadow-none ms-auto"
          onClick={() => setCollapsed(!collapsed)}
        >
          <List size={24} />
        </button>
      </div>

      <hr className="text-secondary" />

      {!collapsed && (
        <ul className="nav nav-pills flex-column mb-auto">

          {/* Dashboard */}
          <li className="nav-item">
            <button
              className="nav-link text-white w-100 text-start border-0 bg-transparent"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </li>

          <hr className="text-secondary my-2" />

          {/* Human Resource */}
          <SidebarMenu
            title="Human Resource"
            icon={<People className="me-2" />}
            menuKey="hr"
            openSubmenu={openSubmenu}
            toggleSubmenu={toggleSubmenu}
          >
            {/* 2. Ginamit na rito ang SidebarMenuItem */}
            <SidebarMenuItem onClick={() => navigate("/employees")}>
              Employees
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/departments")}>
              Departments
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/positions")}>
              Positions
            </SidebarMenuItem>

            <SidebarMenuItem onClick={() => navigate("/genders")}>
              Genders
            </SidebarMenuItem>
          </SidebarMenu>

          <hr className="text-secondary my-2" />

          {/* Attendance */}
          <SidebarMenu
            title="Attendance"
            icon={<CalendarCheck className="me-2" />}
            menuKey="attendance"
            openSubmenu={openSubmenu}
            toggleSubmenu={toggleSubmenu}
          >
            <SidebarMenuItem onClick={() => navigate("/attendance/daily")}>
              Daily Attendance
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/attendance/leave")}>
              Leave
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/attendance/overtime")}>
              Overtime
            </SidebarMenuItem>
          </SidebarMenu>

          <hr className="text-secondary my-2" />

          {/* Payroll */}
          <SidebarMenu
            title="Payroll"
            icon={<CashStack className="me-2" />}
            menuKey="payroll"
            openSubmenu={openSubmenu}
            toggleSubmenu={toggleSubmenu}
          >
            <SidebarMenuItem onClick={() => navigate("/payroll/process")}>
              Payroll Process
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/payroll/payslips")}>
              Payslips
            </SidebarMenuItem>
          </SidebarMenu>

          <hr className="text-secondary my-2" />

          {/* Reports */}
          <SidebarMenu
            title="Reports"
            icon={<FileBarGraph className="me-2" />}
            menuKey="reports"
            openSubmenu={openSubmenu}
            toggleSubmenu={toggleSubmenu}
          >
            <SidebarMenuItem onClick={() => navigate("/reports/audit-trail")}>
              Audit Trail Report
            </SidebarMenuItem>

            <SidebarMenuItem onClick={() => navigate("/reports/attendance")}>
              Attendance Report
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/reports/payroll")}>
              Payroll Report
            </SidebarMenuItem>
          </SidebarMenu>

          <hr className="text-secondary my-2" />

          {/* Administration */}
          <SidebarMenu
            title="Administration"
            icon={<Gear className="me-2" />}
            menuKey="admin"
            openSubmenu={openSubmenu}
            toggleSubmenu={toggleSubmenu}
          >
            <SidebarMenuItem onClick={() => navigate("/admin/users")}>
              Users
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/admin/roles")}>
              Roles
            </SidebarMenuItem>
            
            <SidebarMenuItem onClick={() => navigate("/admin/settings")}>
              Settings
            </SidebarMenuItem>
          </SidebarMenu>

        </ul>
      )}
    </div>
  );
}

export default Sidebar;