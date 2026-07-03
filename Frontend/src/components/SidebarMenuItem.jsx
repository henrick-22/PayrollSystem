function SidebarMenuItem({
    children,
    onClick
}) {

    return (
        <li>
            <button
                className="link-light d-inline-flex text-decoration-none rounded border-0 bg-transparent py-1"
                onClick={onClick}
            >
                {children}
            </button>
        </li>
    );

}

export default SidebarMenuItem;