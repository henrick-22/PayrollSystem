const toDepartmentDto = (data) => ({
    id: data.id,
    name: data.name,
    active: data.active
});

const toDepartmentListDto = (list) => list.map(toDepartmentDto);

module.exports = {
    toDepartmentDto,
    toDepartmentListDto
};