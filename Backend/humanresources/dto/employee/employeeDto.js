// dto/employee/employeeDto.js

const toEmployeeResponseDto = (data) => ({
    id: data.id,
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    phone_number: data.phone_number,
    birth_date: data.birth_date,
    hire_date: data.hire_date,
    separation_date: data.separation_date,
    salary: data.salary,
    address: data.address,
    emergency_contact_name: data.emergency_contact_name,
    emergency_contact_number: data.emergency_contact_number,
    active: data.active,
    department_id: data.department_id, 
    position_id: data.position_id,
    gender_id: data.gender_id,
    department: data.department, 
    position: data.position,     
    gender: data.gender           
});

const mapToEmployee = (data) => ({
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    phone_number: data.phone_number || null, // Gamitin ang || null para siguradong null ang ipadala
    birth_date: data.birth_date,
    hire_date: data.hire_date,
    separation_date: data.separation_date || null, // Gawing null kung empty string o undefined
    salary: data.salary,
    address: data.address || null,
    emergency_contact_name: data.emergency_contact_name || null,
    emergency_contact_number: data.emergency_contact_number || null,
    department_id: data.department_id,
    position_id: data.position_id,
    gender_id: data.gender_id,
    active: data.active !== undefined ? (data.active ? 1 : 0) : 1
});

module.exports = { 
    toCreateEmployeeDto: (data) => mapToEmployee(data),
    toUpdateEmployeeDto: (data) => mapToEmployee(data),
    toEmployeeResponseDto,
    toEmployeeListResponseDto: (list) => Array.isArray(list) ? list.map(toEmployeeResponseDto) : []
};