import express from "express";
import { pool } from "./db.js";
import byerRouter from "./routers/byer.routes.js";

const port = 3000;
const app = express();
app.use(express.json());


app.use("/byer", byerRouter);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});