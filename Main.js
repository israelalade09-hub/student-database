const express = require('express');
const app =  express();
const PORT = process.env.PORT || 5000;
const mongoose = require('mongoose');
require('dotenv').config(); 
const StudentRouter = require('./Routes/Studentrouter');
                    


dbURI = process.env.DB_URI;


app.use(express.json());
app.use("/api/v1/students", StudentRouter);

const start = async() => {
    try {
    await mongoose.connect(dbURI);
    app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.... and db is connected`);
});
    } catch (error) {
        console.log(error);
    }
}

start()


