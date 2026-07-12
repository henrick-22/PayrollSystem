const toPositionDto = (data) => ({
    id: data.id,
    name: data.name
});

const toPositionListDto = (list) => list.map(toPositionDto);

module.exports = { toPositionListDto };