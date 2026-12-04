const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
//register
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });
        res.status(201).json({
            message:"User created successfully",
            user
        });
    } catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// Login
exports.login = async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }
        const passwordMatch =
        await bcrypt.compare(password,user.password);
        if(!passwordMatch){
            return res.status(400).json({
                message:"Wrong password"
            });
        }
        const token = jwt.sign(
            {
                id:user._id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );
        res.json({
            message:"Login success",
            token
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};



// Get all users
exports.getUsers = async(req,res)=>{
    try{
        const users = await User.find();
        res.json(users);
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }

};



