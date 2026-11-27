const user=require('../models/user')
const  jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
require('dotenv').config()
exports.signup=async(req,res,next)=>{
    try{
        const {name,email,role,password}=req.body;
        const hashpassword=await bcrypt.hash(password,12)
        const data=await user.create({name,email,role,password:hashpassword});
        res.status(201).json({
            success:true,
            message:"User is successfully created",
            data
        })
    }catch(err){
        next(err)
    }

}
exports.login=async(req,res,next)=>{
    try{
        console.log(req.body)
        let data=await user.findOne({email:req.body.email})
        if(!data){
            let err=new Error("User not found")
            err.statuscode=404
            return next(err)
        }
        let bool=await bcrypt.compare(req.body.password,data.password)
        if(!bool){
            let err=new Error("Password mismatch")
            err.statuscode=404
            return next(err)
        }
        let token=jwt.sign({id:data._id.toString(),name:data.name,role:data.role},process.env.tokensecret,{expiresIn:"15m"})
        let refresh=jwt.sign({id:data._id.toString(),name:data.name,role:data.role},process.env.refreshsecret,{expiresIn:"1d"})
        data.refresh=refresh
        await data.save()
        res.cookie("refresh",refresh,{
            httpOnly:true
        })
        res.status(200).json({success:true,message:"user logged in successfully",token})
    }catch(err){
        next(err)
    }
}
exports.authenticate=async(req,res,next)=>{
    try{
        let auth=req.get('Authorization')
        if(!auth||!auth.startsWith("Bearer")){
            let err=new Error("Bearer token is needed")
            err.statuscode=400
            return  next(err)
        }
        auth=auth.split(" ")[1]
        let decoded=jwt.verify(auth,process.env.tokensecret)
        req.user=decoded
        next()
    }catch(err){
        next(err)
    }
}
exports.authorization=(role)=>{
    return async(req,res,next)=>{
        try{
            if(role==req.user.role){
                let err=new Error("U are unauthorised")
                err.statuscode=401
                return next(err)
            }
            next()
        }catch(err){
            next(err)
        }
    }
}
exports.validate=(schema)=>{
    return (req,res,next)=>{
        try{
            console.log(req.body)
            const {error,value}=schema.validate(req.body,{abortEarly:false})
            if(!error){
                req.body=value;
                return next();
            }
            let err=error.details.map((val)=>{
                return val.message
            })
            res.status(400).json({success:false,message:"Something went wrong",data:err})
        }catch(err){
            next(err);
        }
    }
}
exports.logout=async(req,res,next)=>{
    try{
        let data=await user.findById(req.user.id)
        data.refresh=null
        await data.save()
        res.clearCookie()
        res.status(200).json({success:true,message:"Successfully logged out",data:[]})
    }catch(err){
        next(err)
    }
}
exports.refresh=async(req,res,next)=>{
    try{
        const refresh=req.cookies.refresh;
        
        if(!refresh){
            let err=new Error("Refresh token is required")
            err.statuscode=400
            return next(err)
        }
        let decoded=jwt.verify(refresh,process.env.refreshsecret)
        console.log(decoded)
        let data=await user.findById(decoded.id)
        console.log(data)
        if(!data){
            let err=new Error("Invalid refresh token")
            err.statuscode=400
            return next(err)
        }
        
        let token=jwt.sign({id:data._id.toString(),name:data.name,role:data.role},process.env.tokensecret,{expiresIn:"15m"})
        res.status(200).json({success:true,message:"New token has been issued",token})
    }catch(err){
        next(err)
    }
}