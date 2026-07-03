const toWorkHistoryDto = (data) => ({
    employee_id: data.employee_id,
    company_name: data.company_name,
    position: data.position,
    date_from: data.date_from,
    date_to: data.date_to,
    salary: data.salary,
    responsibilities: data.responsibilities,
    reason_for_leaving: data.reason_for_leaving
});

const toWorkHistoryResponseDto = (data) => ({
    id: data.id,
    employee_id: data.employee_id,
    company_name: data.company_name,
    position: data.position,
    date_from: data.date_from,
    date_to: data.date_to,
    salary: data.salary,
    responsibilities: data.responsibilities,
    reason_for_leaving: data.reason_for_leaving,
    created_at: data.created_at
});

const toWorkHistoryListResponseDto = (list) => {
    if (!Array.isArray(list)) return [];
    return list.map(toWorkHistoryResponseDto);
};

module.exports = {
    toWorkHistoryDto,
    toWorkHistoryResponseDto,
    toWorkHistoryListResponseDto
};