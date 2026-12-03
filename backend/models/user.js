const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type : String,
        required : true,
        trim : true,
        minlength : [3,"Name must be minimum of three characters"]
    },
    email:{
        type : String,
        required : true,
        trim : true,
        unique:true,
        lowercase:true,
        minlength : [3,"Name must be minimum of three characters"]
    },
    password:{
        type : String,
        required : true
    },
    age:{
        type : Number,
        required : true
    }
})

module.exports = mongoose.model("User", userSchema);
