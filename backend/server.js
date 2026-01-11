import express from "express";
import cors from "cors";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from '@clerk/express';
import { serve } from "inngest/express";
import { functions, inngest } from "./config/inngest.js";

const app= express();

app.use(cors());
app.use(clerkMiddleware());//req.auth
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up the "/api/inngest" (recommended) routes with the serve handler
app.use("/api/inngest", serve({ client: inngest, functions }));


app.get("/", (req, res) => {
    res.send("Hello from Slack Backend Server");
});

const startServer = async()=>{
    try{
        await connectDB();
        if(ENV.NODE_ENV != "production"){
            app.listen(ENV.PORT, () => {
                console.log(`Server is running on ${ENV.PORT}`);
            });
        }
        
    }catch(error){
        console.error("Error starting server:", error);
        process.exit(1);
    }

}

startServer();

