const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../config");

const authGuard = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const readOnly = ["GET", "HEAD", "OPTIONS"];
  const isReadOnly = readOnly.includes(req.method);

  if (isReadOnly) {
    return next();
  }

  if (!authHeader) {
    return res.status(401).json({ error: "Токен отсутствует" });
  }

  const token = authHeader?.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ error: "Неверный формат токена. Используй: Bearer <token>" });
  }

  try {
    req.user = jwt.verify(token, SECRET_KEY);
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Токен истёк" });
    }
    return res.status(401).json({ error: "Токен недействителен" });
  }
};

/**
 * Проверяет роль пользователя
 * @param {...string} roles - допустимые роли
 * @example roleGuard('admin')
 * @example roleGuard('admin', 'moderator')
 */
const roleGuard =
  (...roles) =>
  (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Не авторизован" });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Доступ запрещён. Требуется роль: ${roles.join(" или ")}. Ваша роль: ${req.user.role}`,
      });
    }
    next();
  };

module.exports = { authGuard, roleGuard };
