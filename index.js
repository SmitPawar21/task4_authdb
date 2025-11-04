import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRouter from "./router/AuthRouter.js";
import cors from "cors";

dotenv.config();

const PORT = 5000;

const app = express();
app.use(express.json());
app.use(cors({
    origin: '*',
    methods: ['POST', 'GET', 'PUT', 'DELETE']
}));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use("/auth", authRouter);

app.get('/', (req, res) => {
    res.send("Hi Smit");
})

app.listen(PORT, () => {
    console.log(`Server is listening on PORT: ${PORT}`);
})