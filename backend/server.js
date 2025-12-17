// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();
// const PORT = process.env.PORT || 3000;
// const userRouter = require("./routes/userRouter");

// const app = express();
// app.use(express.json());
// app.use(cors({
//     origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
//     credentials: true,
// }));
// app.use("/api/auth", userRouter);

// if (!process.env.MONGO_URL) {
//     console.warn("Warning: MONGO_URL is not set in .env");
// }
// if (!process.env.JWT_SECRET) {
//     console.warn("Warning: JWT_SECRET is not set in .env; using fallback");
// }

// mongoose
//     .connect(process.env.MONGO_URL)
//     .then(() => console.log("MongoDB connected"))
//     .catch((err) => console.log("Error: ", err));

// app.listen(PORT, () => {
//     console.log(`Server running successfully on port ${PORT}`);
// });



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const PORT = 3000;
const userRouter = require("./routes/userRouter");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/auth", userRouter);

mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("MongoDB Connected")).catch((err)=> console.log("Error: ", err));

app.listen(PORT, ()=>{
    console.log("Server running Successfully");
})