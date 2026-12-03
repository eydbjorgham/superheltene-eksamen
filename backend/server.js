import express from "express";
import helteRoutes from "./routers/helte.routes.js"
// import { pool } from "./db.js";


const port = 3000;

const app = express();
app.use(express.json());
app.use("/helte", helteRoutes)


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});