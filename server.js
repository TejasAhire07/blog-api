const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();

connectDB();

const app = express();
const PORT = 4000;

app.use(express.json())

app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));

app.listen(PORT, ()=>{
    console.log(`Server started from the server on ${PORT}`);
})