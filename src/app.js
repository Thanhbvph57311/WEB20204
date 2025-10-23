import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routers/index";

dotenv.config();
connectDB();
const app = express();
app.use(express.json());

app.post("/", (req, res) => {
  console.log(req.body);
  res.status(200).json(req.body);
});
app.use("/api", router);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
