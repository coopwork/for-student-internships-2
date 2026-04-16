module.exports = {
  SECRET_KEY:
    process.env.JWT_SECRET || "fake-backend-secret-key-change-in-prod",
  TOKEN_EXPIRES: process.env.TOKEN_EXPIRES || "8000h",
  PORT: process.env.PORT || 3001,
};
