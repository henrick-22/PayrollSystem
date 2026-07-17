const toPositionDto = (data) => ({
    id: data.id,
    name: data.name,
    active: data.active
});

const toPositionListDto = (list) => list.map(toPositionDto);

module.exports = {
    toPositionDto,
    toPositionListDto
};