import express from "express";
import dotenv from "dotenv";
import { checkTasksTable } from "./middlware/checkTasksTable.js";
import router from "./routes/taskRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Routes
app.use("/api", checkTasksTable, router);
//Server Listening
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
