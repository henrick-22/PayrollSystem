const toGenderDto = (data) => ({
    id: data.id,
    name: data.name,
    active: data.active
});

const toGenderListDto = (list) => list.map(toGenderDto);

module.exports = {
    toGenderDto,
    toGenderListDto
};