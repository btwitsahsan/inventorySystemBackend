const dotenv = require("dotenv").config();
const express = require("express");
const mongoose =require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const userRoute = require("./routes/userRoute");
const customerRoute = require("./routes/customerRoute");
const errorHandler = require("./middleware/errorMiddlerware");

const app = express();

// MiddleWare
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended: false}));
app.use(
    cors({
      origin: ["http://localhost:3000",""],
      credentials: true, // ✅ Required to send cookies
      allowedHeaders: ["Content-Type", "Authorization"],
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    })
  );

const PORT = process.env.PORT || 5000;

//  Routes
app.get("/",(req,res)=>{
    res.send("home page....")
})
// User Routes
app.use("/api/users", userRoute)
app.use("/api/customer", customerRoute)

//Error Middleware
app.use(errorHandler);



mongoose
.connect(process.env.MONGO_URI, {
    dbName: "InventorySystem"
})
.then(()=>{
    app.listen(PORT, ()=>{
        console.log(`server running on port ${PORT}`)
    })
})
.catch((err)=> console.log(err))