const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { SECRET_KEY, TOKEN_EXPIRES } = require("../config");
const { authGuard } = require("../middleware/auth");

module.exports = (router) => {
  const authRouter = express.Router();

  const createToken = (payload) =>
    jwt.sign(payload, SECRET_KEY, { expiresIn: TOKEN_EXPIRES });

  const safeUser = (user) => {
    const { password, ...rest } = user;
    return rest;
  };

  // ── POST /auth/login ──────────────────────────────────
  authRouter.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "email и password обязательны" });
    }

    const db = router.db.getState();
    const user = db.users.find((u) => u.email === email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const token = createToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.json({ token, user: safeUser(user) });
  });

  // ── POST /auth/register ───────────────────────────────
  authRouter.post("/register", (req, res) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ error: "email, password и name обязательны" });
    }

    const db = router.db.getState();

    if (db.users.find((u) => u.email === email)) {
      return res
        .status(409)
        .json({ error: "Пользователь с таким email уже существует" });
    }

    const newUser = {
      id: Date.now(),
      email,
      password: bcrypt.hashSync(password, 10),
      name,
      role: "user", // новые пользователи всегда user
      createdAt: new Date().toISOString(),
    };

    router.db.get("users").push(newUser).write();

    const token = createToken({
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    res.status(201).json({ token, user: safeUser(newUser) });
  });

  // ── GET /auth/me  (требует токен) ─────────────────────
  authRouter.get("/me", authGuard, (req, res) => {
    const db = router.db.getState();
    const token = req.header('Authorization')?.replace('Bearer ', '');
		const userId = jwt.decode(token).id;
    const user = db.users.find((u) => u.id === userId);

    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    res.json(safeUser(user));
  });

  // ── PATCH /auth/me  — обновить свой профиль ───────────
  authRouter.patch("/me", authGuard, (req, res) => {
    const { name, password } = req.body;
    const db = router.db.getState();
    const user = db.users.find((u) => u.id === req.user.id);

    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    if (name) user.name = name;
    if (password) user.password = bcrypt.hashSync(password, 10);
    user.updatedAt = new Date().toISOString();

    router.db.get("users").find({ id: req.user.id }).assign(user).write();

    res.json(safeUser(user));
  });

  return authRouter;
};
