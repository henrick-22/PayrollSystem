import { Modal, Button } from "react-bootstrap";

function FormModal({

    show,

    onClose,

    onSave,

    title,

    children,

    saveText = "Save",

    hideSave = false,

    loading = false

}) {

    return (

        <Modal
            show={show}
            onHide={onClose}
            centered
            size="lg"
        >

            <Modal.Header closeButton>

                <Modal.Title>

                    {title}

                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                {children}

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={onClose}
                >

                    Cancel

                </Button>

                {
                    !hideSave && (

                        <Button

                            variant="primary"

                            onClick={onSave}

                            disabled={loading}

                        >

                            {

                                loading

                                    ? (

                                        <>

                                            <span

                                                className="spinner-border spinner-border-sm me-2"

                                            />

                                            Saving...

                                        </>

                                    )

                                    : saveText

                            }

                        </Button>

                    )
                }

            </Modal.Footer>

        </Modal>

    );

}

export default FormModal;