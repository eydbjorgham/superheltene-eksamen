import express from "express";
import helteRoutes from "./routers/helte.routes.js"
import byerRouter from "./routers/byer.routes.js"
import bookingerRouter from "./routers/bookinger.routes.js";

import { pool } from "./db.js";


const port = 3000;
const app = express();
app.use(express.json());


app.use("/helte", helteRoutes)
app.use("/byer", byerRouter);
app.use("/bookinger", bookingerRouter);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});