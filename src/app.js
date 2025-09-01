import express from "express"
const app = express()
import { connectDB }from "./config/db.js"
import userRouter from "./routes/user/userRoutes.js"
import adminRouter from "./routes/admin/adminRoutes.js"
import cookieParsser from "cookie-parser"
import dotenv from "dotenv"
dotenv.config() // load .env variables
connectDB()
.then(() => {
    console.log('Database connection established successfully');
    app.listen(process.env.PORT, () => console.log(`server successfully running of port: ${process.env.PORT}`))
})

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cookieParsser());

app.use('/user',userRouter);
app.use('/admin',adminRouter)
