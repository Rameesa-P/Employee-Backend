const users=require('../model/userModel')
const jwt=require("jsonwebtoken")



exports.registerController=async(req,res)=>{

    console.log("inside registerController");
    
    const {name,email,password}=req.body
    console.log(name,email,password);
    
    try{
        const existingUser = await users.findOne({email})
        if (existingUser){
            res.status(409).json("user already exist")
        }
        else{
            const newUser = new users({name,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        res.status(400).json(err)
    }
    }


exports.loginController= async (req,res)=>{
    console.log("inside loginController");

    const {email,password}=req.body

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            if(existingUser.password == password){
                const token=jwt.sign({UserEmail:existingUser.email},process.env.JWT_PASSWORD)
            res.status(200).json({user:existingUser,token})
            } 
        
        else{
            res.status(404).json("invalid Email/password")
        }
    }
    else{
        res.status(401).json("Account doesnot exist")
    }
}

    catch(err){
        res.status(500).json(err)
    }

    
}