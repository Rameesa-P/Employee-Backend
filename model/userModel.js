const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
        
    },
    bio:{
        type:String,
        default:"booking User"
        
    },

    role:{
        type:String,
        default:"user"
    },

    profile:{
        type:String,
        default:""
       
    }

})

const users=mongoose.model("users",userSchema)
module.exports=users