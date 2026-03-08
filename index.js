require('dotenv').config()


const express=require('express')
const cors=require('cors')
const router=require('./Routes/router')

require('./db/dbConnection')

//server creation 

const server=express()

server.use(cors())

//use default middleware

server.use(express.json())
server.use(router)

const PORT=process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log(`server running at port ${PORT}`);
    
})

server.get('/',(req,res)=>{
    res.status(200).send('<h1 style="color:red">server running at port 3000 and waiting for client request</h1>')
})

