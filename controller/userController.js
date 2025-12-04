import { User } from "../models/userModels.js";
import { generateToken } from "../utils/generateToken.js";
import { sendemail } from "../utils/sendemail.js";
import bcrypt from "bcrypt";
import crypto from "crypto";



// register user
export const registerUser = async (req, res) => {
    
    try{

const {name, email, password} = req.body

if (!name || !email || !password)
    return res.status(400).json({message: "All fields required"});
const exist = await User.findOne({email});
if (exist) 
    return res.status(400).json({message: "Email already exist "});
const hashedPass = await bcrypt.hash(password, 10);


const user = await User.create({
    name,
    email,
    password: hashedPass,
});
return res.status(200).json({message:"User registered successfully",user});
    } catch(err){
res.status(500).json({message: err.message});
    }

};


// login

export const loginUser = async (req, res) => {

    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({message: "User not found "});
const match = await bcrypt.compare( password, user.password );
if (!match)
    return res.status(400).json({message: "Invalid Credentials"});

const token = generateToken(user._id);
return res.status(200).json({
    message: "Login successfull",
    token,
    user,
});

    } catch (err) {
        return res.status(500).json({message: err.message});
    }

};


// get all users

export const getUsers = async (req, res) => {
     try{
    const allUsers = await User.find();
    return res.status(200).json ({ message: "All Users Fetched successfully", users: allUsers});
     } catch (err) {
        return res.status(500).json({ message: err.message})
        
     }
};

// get single user

export const getUserById = async (req, res) => {
try {
    const id = req.params.id;
    const user = await User.findOne({ _id: id });
    return res.status(200).json({ message: "User Fetched Successfully", user});
} catch (err) {
return res.status(500).json ({message: err.message})
}
};

// update user  

export const updateUser = async (req, res) => {

    try {
        const id = req.params.id;
 const updateUser = await User.findByIdAndUpdate( id, req.body, { new : true }); 
 res.status(200).json({ success: true, message: "User Updated successfully ", user: updateUser});
    } catch (err) {
        return res.status(500).json ({ success: false, message: err.message });
    }
   
};


// delete user

export const deleteUser = async (req, res) => {
    try{
        const id = req.params.id;
        const deletedUser = await User.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "User deleted successfully ", user: deletedUser});
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    };

}


// forgot password

export const forgotPassword = async ( req, res) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({ email});

        if (!user)
            return res.status(404).json({succes:false, message: "user not found"});


        const resetToken = crypto.randomBytes(32).toString ("hex");
        user.resetToken = resetToken;
        user.resetTokenExpire = Date.now() + 40 * 60  * 1000;
        await user.save();

       const resetURL = `http://localhost:8000/api/reset-password/${resetToken}`
        await sendemail (email, "Password Reset", `Reset your Password: ${resetURL}`);

        res.status(200).json({message: "Reset link sent to email"});
    }  catch (err) {
        return res.status(404).json({message: err.message});
    };
}


// reset user

export const resetPassword = async ( req, res) => {

try{
const { token } = req.params;
const { newPassword } = req.body;

const user = await User.findOne({
    resetToken: token,
    resetTokenExpire: { $gt: Date.now() },
});

if (!user) 
    return res.status(400).json({ succes: false, message: "Token invalid or expired"});

user.password = await bcrypt.hash(newPassword, 10);
user.resetToken = undefined;
user. resetTokenExpire = undefined;
await user.save();

res.status(200).json({ success: true, message: "Password reset successfull", 
      user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
            newPassword: newPassword
});

} catch(err) {
    return res.status(404).json({message: " internal server error"});
};

}
