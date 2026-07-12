import { Row, Col } from "react-bootstrap";
import { TextInput, SelectInput, DateInput, TextArea, NumberInput } from "@/components/common/form";

function WorkHistoryForm({
    workHistory,
    setWorkHistory,
    errors = {}, 
    setErrors, 
    readOnly = false
}) {
    const handleChange = (e) => {
        if (readOnly) return;
        const { name, value } = e.target;
        
        setWorkHistory({
            ...workHistory,
            [name]: value
        });

        if (setErrors && errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    return (
        <div className="compact-form">
            <Row className="g-2 mb-2">
                <Col md={6}>
                    <TextInput
                        label="Company Name"
                        name="company_name"
                        value={workHistory.company_name || ""}
                        onChange={handleChange}
                        required
                        disabled={readOnly}
                        error={errors.company_name}
                    />
                </Col>
                <Col md={6}>
                    <TextInput
                        label="Position"
                        name="position"
                        value={workHistory.position || ""}
                        onChange={handleChange}
                        required
                        disabled={readOnly}
                        error={errors.position}
                    />
                </Col>
            </Row>

            <Row className="g-2 mb-2">
                <Col md={4}>
                    <DateInput
                        label="Date From"
                        name="date_from"
                        value={workHistory.date_from || ""}
                        onChange={handleChange}
                        required
                        disabled={readOnly}
                        error={errors.date_from}
                    />
                </Col>
                <Col md={4}>
                    <DateInput
                        label="Date To"
                        name="date_to"
                        value={workHistory.date_to || ""}
                        onChange={handleChange}
                        disabled={readOnly}
                        error={errors.date_to}
                    />
                </Col>
                <Col md={4}>
                    <NumberInput
                        label="Salary"
                        name="salary"
                        value={workHistory.salary || ""}
                        onChange={handleChange}
                        disabled={readOnly}
                        error={errors.salary}
                    />
                </Col>
            </Row>

            <Row className="g-2 mb-2">
                <Col md={12}>
                    <TextArea
                        label="Responsibilities"
                        name="responsibilities"
                        value={workHistory.responsibilities || ""}
                        onChange={handleChange}
                        rows={2}
                        disabled={readOnly}
                        error={errors.responsibilities}
                    />
                </Col>
            </Row>

            <Row className="g-2 mb-1">
                <Col md={12}>
                    <TextArea
                        label="Reason for Leaving"
                        name="reason_for_leaving"
                        value={workHistory.reason_for_leaving || ""}
                        onChange={handleChange}
                        rows={2}
                        disabled={readOnly}
                        error={errors.reason_for_leaving}
                    />
                </Col>
            </Row>
        </div>
    );
}

export default WorkHistoryForm;