const User = require("../models/user")
const Bcrypt =require("bcrypt")

const registerUser = async(req,res) =>{
    console.log("outside try")
    try{
        console.log("inside try")
        const { name, email, password, age} = req.body

        const hashpassword=await bcrypt.hash(password,10);


        const data = new User({
            name,
            email,
            password :hashpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        console.log("inside catch")
        res.status(500).json({
            success: false,
            message: "Registraiton fail",
            data: error
        })
    }
}

const loginUser = async(req,res)=>{
    try{
        const {email, password}=req.body;
        const user = await User.findOne({email})
        const validpassword = await bcrypt.compare(password,user.password)
        if(!user){
            return res.status(400).json({
                success : false,
                message : "no user id found"
            })
        }
        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }

        res.status(200).json({
            success: true,
            message: "login success",
            user:{
                id: user._id,
                name: user.name,
                password: user.password,
                email: user.email,
                age: user.age    
            }
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error
        })
    }
}
const getuser= async (req,res)=>{
    try{
        const users=await User.find().select("-passwword")
        res.status(200).json({
            success:true,
            message:"Data of all users displayed",
            data:users
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Data of all users not diplayed"
        })
    }
}

module.exports = {registerUser,loginUser,getuser}