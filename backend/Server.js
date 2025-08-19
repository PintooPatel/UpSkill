import express from "express"
import bodyParser from "body-parser";
import cors from "cors"
import 'dotenv/config'
import ConnectDB from './config/db.config.js'

import authMiddleware from "./Middleware/Auth.Middleware.js"
import UserRoute from "./Routes/User.Route.js"
import CourseRoute from "./Routes/Course.Route.js"


const app = express();

app.use(cors());
app.use(bodyParser.json());

ConnectDB();

app.get('/',(req,res) => {})

app.use('/api/users', UserRoute);
app.use('/api/courses',authMiddleware,CourseRoute);


app.listen(process.env.PORT, () => {
    console.log(`Server is Running on port ${process.env.PORT}`);
})