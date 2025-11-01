const express = require('express');
const createServer = require('node:http');
const Server = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();


const app = express();
const PORT = process.env.PORT || 8000;

//mongoose connection
main().then(()=>{
console.log("DB Connection Successful")
})
.catch(err => console.log(err));    

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/videoCall');
}

// importing routes
const authRoutes = require('./routes/auth.route.js');

// Routes
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});