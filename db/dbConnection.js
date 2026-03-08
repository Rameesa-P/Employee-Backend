const mongoose=require('mongoose')

const CONNECTION_STRING=process.env.Connection_String 

mongoose.connect(CONNECTION_STRING).then(res=>{
    console.log("MongoDb atlas connected to server");

}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})