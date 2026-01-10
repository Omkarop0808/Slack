import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { ENV } from "./config/env.js";

const app= express();

const MONGO_URL= ENV.MONGO_URL || 5001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

app.get("/", (req, res) => {
    res.send("Hello from Slack Backend Server");
});

app.listen(ENV.PORT, () => {
    console.log(`Server is running on http://localhost:${ENV.PORT}`);
});