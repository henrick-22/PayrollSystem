function DataTable({ columns, data }) {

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

                    </tr>

                </thead>

                <tbody>

                    {
                        data.length > 0 ?

                            data.map((row, index) => (

                                <tr key={index}>

                                    {

                                        visibleColumns.map((column) => (

                                            <td key={column.accessor}>

                                                {row[column.accessor]}

                                            </td>

                                        ))

                                    }

                                </tr>

                            ))

                            :

                            <tr>

                                <td
                                    colSpan={visibleColumns.length}
                                    className="text-center"
                                >

                                    No records found.

                                </td>

                            </tr>

                    }

                </tbody>

            </table>

        </div>

    );

}

export default DataTable;