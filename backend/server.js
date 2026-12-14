import express from "express";
import helteRoutes from "./routers/helte.routes.js"
import byerRouter from "./routers/byer.routes.js"
import bookingerRouter from "./routers/bookinger.routes.js";
import kunderRouter from "./routers/kunder.routes.js";
import kraefterRouter from "./routers/kraefter.routes.js";
import missionstyperRouter from "./routers/missionstyper.routes.js"

import { pool } from "./db.js";
import errorhandler from "./errorhandling/errorhandler.js";
import cors from "cors";


const port = 3000;
const app = express();
app.use(express.json());
app.use("/billeder", express.static("public/billeder"));
app.use(cors());

app.use("/helte", helteRoutes);
app.use("/byer", byerRouter);
app.use("/bookinger", bookingerRouter);
app.use("/kunder", kunderRouter);
app.use("/kraefter", kraefterRouter);
app.use("/missionstyper", missionstyperRouter);
app.use(errorhandler)

pool
  .query("SELECT NOW()")
  .then((r) => console.log("DB forbundet:", r.rows[0].now))
  .catch((err) => console.error("DB fejl:", err.message));

const server = app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

server.on("error", (err) => {
  console.error("Kunne ikke starte serveren:", err.message);
  process.exit(1);
});
