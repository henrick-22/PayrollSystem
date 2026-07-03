import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

function ColumnVisibilityModal({
    show,
    onClose,
    columns,
    setColumns
}) {

    const [tempColumns, setTempColumns] = useState([]);

    useEffect(() => {

        setTempColumns(columns);

    }, [columns, show]);

    const toggleColumn = (accessor) => {

        setTempColumns(

            tempColumns.map(column =>

                column.accessor === accessor
                    ? {
                        ...column,
                        visible: !column.visible
                    }
                    : column

            )

        );

    };

    const handleSave = () => {

        setColumns(tempColumns);

        onClose();

    };

    return (

        <Modal
            show={show}
            onHide={onClose}
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>

                    Column Visibility

                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                {

                    tempColumns.map(column => (

                        <Form.Check

                            key={column.accessor}

                            type="checkbox"

                            className="mb-2"

                            label={column.header}

                            checked={column.visible}

                            onChange={() => toggleColumn(column.accessor)}

                        />

                    ))

                }

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={onClose}
                >

                    Cancel

                </Button>

                <Button
                    variant="primary"
                    onClick={handleSave}
                >

                    Save

                </Button>

            </Modal.Footer>

        </Modal>

    );

}

export default ColumnVisibilityModal;