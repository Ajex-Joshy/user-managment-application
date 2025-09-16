import express from "express";
const app = express();
import { connectDB } from "./config/db.js";
import userRouter from "./routes/user/userRoutes.js";
import adminRouter from "./routes/admin/adminRoutes.js";
import cookieParser from "cookie-parser";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import expressEjsLayouts from "express-ejs-layouts";
dotenv.config(); // load .env variables
connectDB().then(() => {
  console.log("Database connection established successfully");
  app.listen(process.env.PORT, () =>
    console.log(`server successfully running of port: ${process.env.PORT}`)
  );
});
app.set("view engine", "ejs");
app.set(
  "views",
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), "views")
);
app.use(expressEjsLayouts);
app.set("layout", "layouts/layout");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));
app.use((req, res, next) => {
  res.setHeader(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, private"
  );
  next();
});

app.use("/user", userRouter);
app.use("/admin", adminRouter);
app.use("/", (req, res) => {
  res.redirect("/user/login");
});
