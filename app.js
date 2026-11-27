const ex=require('express')
const app=ex()
const mongoose=require('mongoose')
require('dotenv').config()
const cookieparser=require('cookie-parser')
const route=require('./router/route')
app.use(ex.json())
app.use(cookieparser())
app.use(route) 
app.use((req,res,next)=>{
    try{
        res.status(404).json({success:false,message:"Page is not found",data:[]})
    }catch(err){
        next(err) 
    }
})
app.use((err,req,res,next)=>{
    res.status(err.statuscode||500).json({sucess:false,message:err.message||"Server error",data:[]})
})

mongoose.connect(process.env.DB_URL).then(()=>{
    app.listen(process.env.PORT||3005,()=>{
        console.log(`http://localhost:${process.env.PORT||3005}`)
    })
})