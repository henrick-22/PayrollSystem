function SidebarMenu({
    title,
    icon,
    menuKey,
    openSubmenu,
    toggleSubmenu,
    children
}) {

    return (
        <li className="mb-1">

            <button
                className={`btn btn-toggle d-inline-flex align-items-center rounded border-0 text-white w-100 ${
                    openSubmenu !== menuKey ? "collapsed" : ""
                }`}
                onClick={() => toggleSubmenu(menuKey)}
            >
                {icon}
                {title}
            </button>

            <div
                className={`collapse ${
                    openSubmenu === menuKey ? "show" : ""
                }`}
            >
                <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ps-4">
                    {children}
                </ul>
            </div>

        </li>
    );

}

export default SidebarMenu;