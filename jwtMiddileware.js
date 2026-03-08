const jwt=require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt middleware");
    const token=req.headers['authorization'].split(" ")[1]
    if(token){
try {

    const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)
    console.log(jwtResponse);
     req.payload = jwtResponse.UserEmail   
        next()

} catch (error) {
    res.status(401).json("authorization failed")
}
    }
    else{
        res.status(401).json("authorization failed....Token is Missing")
    }
    

}
module.exports=jwtMiddleware