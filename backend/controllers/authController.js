const jwt= require("jsonwebtoken");
//const asyncHandler= require('express-async-handler');
const User= require('../models/User');
const generateToken= (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn: '30d',
    });
}
exports.registerUser= async(req,res)=>{const {name, email, password, profilePic} = req.body;
console.log(req.body);
console.log("the");
if(!name || !email || !password){
    return res.status(400).json({message: 'Please fill all fields'});
}
try{
    const userExists= await User.findOne({email});  
    if(userExists){
        return res.status(400).json({message: 'User already exists'});
    }
    const user = await User.create({
        name,
        email,
        password,
        profilePic,
    });
    
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,  
            profilePic: user.profilePic,
            token: generateToken(user._id),
        });
    
}catch(error){
        res.status(500).json({message: 'Server error'});
}
};
    //const userExists= await User.find};
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password' });
    }

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                profilePic: user.profilePic,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
//exports.protect= asyncHandler(async(req,res)=>{};
