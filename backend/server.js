import express from "express";
// import { pool } from "./db.js";


const port = 3000;

const app = express();
app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});