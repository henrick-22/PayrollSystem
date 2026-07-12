const toDepartmentDto = (data) => ({
    id: data.id,
    name: data.name
});

const toDepartmentListDto = (list) => list.map(toDepartmentDto);

module.exports = { toDepartmentListDto };