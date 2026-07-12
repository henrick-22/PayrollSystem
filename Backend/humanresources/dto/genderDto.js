const toGenderDto = (data) => ({
    id: data.id,
    name: data.name
});

const toGenderListDto = (list) => list.map(toGenderDto);

module.exports = { toGenderListDto };