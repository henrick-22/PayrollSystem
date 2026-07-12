const toLoginDto = (data) => ({
    username: data.username ? data.username.trim() : data.email?.trim().toLowerCase(),
    password: data.password
});

module.exports = { toLoginDto };