
//notecontroller
let noteSchema=require('../model/noteSchema')

exports.createNote=async(req,res)=>{
    let payload=await noteSchema.create(req.body);
    res.status(201)
    .json({sucess:true,message:'note creatred successfully',payload})
}


exports.allNote=async(req,res)=>{
    let payload=await noteSchema.find({})
    res.status(200)
    .json({sucess:true,message:'note fetched successfully',payload})
}

exports.singleNote=async(req,res)=>{
    let payload=await noteSchema.findOne({_id:req.params.id})
    res.status(200)
    .json({sucess:true,message:'note fetched successfully',payload})
}

exports.update=async(req,res)=>{
     await noteSchema.updateOne({_id:req.params.id},{$set:req.body})
    res.status(200)
     .json({sucess:true,message:'note fetched successfully'})
}

exports.deleteNote=async(req,res)=>{
    await noteSchema.deleteOne({_id:req.params.id})
    res.status(200)
    .json({sucess:true,message:'deleted fetched successfully'})
}