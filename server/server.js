const jsonServer = require("json-server");
const cors = require("cors");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/config");
const authRouter = require("./routes/auth");
const uploadRouter = require("./routes/upload");
const { authGuard, roleGuard } = require("./middleware/auth");
const { delay } = require("./middleware/delay");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults({
  static: "./uploads",
});

server.use(cors());
server.options("*", cors());
server.use(jsonServer.bodyParser);
server.use(middlewares);

server.use(
  "/uploads",
  require("express").static(path.join(__dirname, "uploads")),
);

server.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "🚀 Fake Backend API",
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: "list",
      filter: true,
    },
  }),
);

server.get("/docs.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

server.use("/auth", authRouter(router));
server.use("/upload", uploadRouter);

server.use("/api", authGuard);

server.use("/api", async (req, res, next) => {
  const readOnly = ["GET", "HEAD", "OPTIONS"];
  const isReadOnly = readOnly.includes(req.method);

  await delay(250, 1500);

  if (isReadOnly) return next();

  roleGuard("admin")(req, res, next);
});

server.use("/api", (req, res, next) => {
  if (req.query.search) {
    req.query.q = req.query.search;
    delete req.query.search;
  }
  next();
});

server.use("/api", router);

server.use((req, res) => {
  res
    .status(404)
    .json({ error: `Маршрут ${req.method} ${req.path} не найден` });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`\n🚀 Fake backend запущен: http://localhost:${PORT}`);
  console.log(`\n📖 Swagger UI:  http://localhost:${PORT}/docs`);
  console.log(`📄 OpenAPI JSON: http://localhost:${PORT}/docs.json`);
  console.log(`\n📌 AUTH`);
  console.log(`   POST   /auth/login`);
  console.log(`   POST   /auth/register`);
  console.log(`   GET    /auth/me`);
  console.log(`\n📌 UPLOAD`);
  console.log(`   POST   /upload/image        → { url: "/uploads/..." }`);
  console.log(`\n📌 API (Bearer token required)`);
  console.log(`   GET    /api/:resource`);
  console.log(`   GET    /api/:resource/:id`);
  console.log(`   POST   /api/:resource       [admin only]`);
  console.log(`   PUT    /api/:resource/:id   [admin only]`);
  console.log(`   PATCH  /api/:resource/:id   [admin only]`);
  console.log(`   DELETE /api/:resource/:id   [admin only]\n`);
});
