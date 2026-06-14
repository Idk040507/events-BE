require("dotenv").config();
let express = require("express");
let cors = require("cors");
let bookingRouter = require("./routes/bookingRoutes");

let app = express();
app.use(cors());
app.use(express.json());
app.use("/",bookingRouter);

let PORT = process.env.PORT || 9000;
app.listen(PORT,()=>console.log("Server is running on port "+PORT));