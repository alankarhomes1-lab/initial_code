import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js"
import Routes from './routes/routes.js'
import cors from 'cors'

dotenv.config();
connectDB();

const app = express();

app.use(express.json());


app.use(cors());

app.use("/main",Routes)


const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(

  ` Server is running on ${PORT}`
));
 