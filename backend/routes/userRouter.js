// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");

// const router = express.Router();

// router.post("/register", async (req, res) => {
//     try {
//         const { name, email, password } = req.body;
//         if (!name || !email || !password) {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         const existing = await User.findOne({ email });
//         if (existing) {
//             return res.status(400).json({ message: "Email already registered" });
//         }

//         const hashPassword = await bcrypt.hash(password, 10);
//         const user = new User({ name, email, password: hashPassword });
//         await user.save();
//         res.status(201).json({ message: "User registered successfully" });
//     } catch (err) {
//         console.error("Register error:", err);
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// router.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         if (!email || !password) {
//             return res.status(400).json({ message: "Email and password are required" });
//         }

//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({ message: "User not found" });
//         }

//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             return res.status(400).json({ message: "Wrong password" });
//         }

//         const token = jwt.sign(
//             { id: user._id },
//             process.env.JWT_SECRET || "dev_secret",
//             { expiresIn: "1d" }
//         );
//         res.json({ message: "Login success", token });
//     } catch (err) {
//         console.error("Login error:", err);
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// });

// module.exports = router;


const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router()

router.post("/register", async (req, res)=>{
    const {name, email, password} = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({
        name,
        email,
        password: hashPassword
    });

    await user.save();
    res.status(201).json({message:"User Registered Successfully"});
});

router.post("/login", async (req, res) => {
    const {email, password} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({message: "Wrong Password"});
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.status(400).json({message: "Wrong Password"});
    }

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

    res.json({message: "Login Success", token});

})

module.exports = router;