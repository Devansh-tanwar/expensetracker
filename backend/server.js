require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const app=express();
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const incomeRoutes = require('./routes/incomeRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const DashboardRoutes = require('./routes/DashboardRoutes');
app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

connectDB=async()=>{
    try{
        await mongoose.connect(process.env.Mongo_URL,{});
        console.log("MongoDB connected successfully");
    }catch(err){
        console.log("MongoDB connection failed", err);
        process.exit(1);
    }
};
connectDB();
app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/income", incomeRoutes);
app.use("/api/v1/expense", expenseRoutes);
app.use("/api/v1/dashboard", DashboardRoutes);

app.use('/uploads', express.static(path.join(__dirname, "uploads")));

const PORT=process.env.PORT || 8000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});