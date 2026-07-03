function DataTable({ columns, data, onView, onEdit, onDelete }) {

    const visibleColumns = columns.filter(
        (column) => column.visible
    );

    return (

        <div className="table-responsive">

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        {

                            visibleColumns.map((column) => (

                                <th key={column.accessor}>

                                    {column.header}

                                </th>

                            ))

                        }

                        {

                            (onView || onEdit || onDelete) && (

                                <th className="text-center">

                                    Actions

                                </th>

                            )

                        }

                    </tr>

                </thead>

                <tbody>

                    {
                        data && data.length > 0 ? (
                            data.map((row, index) => (
                                <tr key={row.id || index}>
                                    {visibleColumns.map((column) => (
                                        <td key={column.accessor}>
                                            {row[column.accessor]}
                                        </td>
                                    ))}

                                    {(onView || onEdit || onDelete) && (
                                        <td className="text-center">
                                            <div className="btn-group">
                                                {onView && (
                                                    <button
                                                        className="btn btn-sm btn-info"
                                                        onClick={() => onView(row)}
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>
                                                )}

                                                {onEdit && (
                                                    <button
                                                        className="btn btn-sm btn-warning"
                                                        onClick={() => onEdit(row)}
                                                    >
                                                        <i className="bi bi-pencil-square"></i>
                                                    </button>
                                                )}

                                                {onDelete && (
                                                    <button
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => onDelete(row.id)}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={visibleColumns.length + (onView || onEdit || onDelete ? 1 : 0)}
                                    className="text-center py-4 text-muted"
                                >
                                    No records found.
                                </td>
                            </tr>
                        )
                    }

                </tbody>

            </table>

        </div>

    );

}

export default DataTable;