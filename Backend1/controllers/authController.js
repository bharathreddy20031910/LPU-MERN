const express = require('express')
const User = require('../models/UserSchema')
const jwt = require('jsonwebtoken')
const Projects = require('../models/ProjectSchema')
const Marks = require('../models/MarksSchema')
const {v4:uuidv4} = require('uuid')
const {randomUUID} = require('crypto')



const login =  async (req,res)=>{
try {
    const {email , password}= req.body
    const user = await User.findOne({email,password})
    if(!user){
return res.json("Invalid Credentials")
    }
    const acesstoken = jwt.sign({user:user._id , email:user.email},"Bharath",{expiresIn:"5m"})
    const refreshToken = jwt.sign({user:user._id , email:user.email},"BharathRefresh",{expiresIn:"7d"})

    user.refreshToken = refreshToken
    await user.save()

        if(user.role === "Teacher"){
    return res.status(200).json({message: `welcome ${user.role}` , acesstoken,refreshToken})
        }
        res.status(200).json({acesstoken,refreshToken,user})

} catch (error) {
   res.status(400).json(error) 
   console.log(error)
}
}


const refreshToken = async (req,res)=>{
    const {token} = req.body
    if(!token){
 return res.status(401).json({message:"No token is there"})
    }
try {
    const payload = jwt.verify(token,"BharathRefresh")
     const user = await User.findById(payload.user)

     if(!user || user.refreshToken !== token){
        return res.status(401).json({message:"Unauthorized"})
     }

     const acesstoken = jwt.sign({user:user._id , email:user.email},"Bharath",{expiresIn:"15m"})
     res.status(200).json({acesstoken,message:"Login sucessfull"})
} catch (error) {
    res.status(400).json(error)
}
}

const register =  async (req,res)=>{
try {
    const {name,email,password,role,department}= req.body
const Id = randomUUID()
     const user = await User.create({name,email,collegeId:Id,password,role,department})
    res.status(201).json(user)
} catch (error) {
    res.status(400).json(error)
}
 
}

const profile = async (req,res)=>{
try {
    // const user = await Users.find({})
    res.status(200).json({message:"Login sucessfull"})
} catch (error) {
    res.status(401).json(error)
    console.log(error)
}
}

const marks =async (req,res)=>{
try {
   const {studentId,maths,science} = req.body

   const marks = await Marks.create({studentId,maths,science})
    res.status(201).json(marks)

} catch (error) {
   res.status(400).json(error) 
}
}

const search = async (req,res)=>{

    try {
        const {department} = req.query

        let filter ={}
        if(department){
       filter.department = department
        }

        const student = await Users.find(filter)
        res.status(201).json(student)
    } catch (error) {
        res.status(500).json(error)
    }
}
 const project = async (req,res)=>{
try {
    const {studentId,teacherId,project,status} = req.body

    const projects = await Projects.create({studentId,teacherId,project,status})
    res.status(201).json(projects)
} catch (error) {
    res.status(400).json(error)
}
 }

 const studentDetails = async (req,res)=>{
    try {
        const student = await User.findById(req.params.id)

    const marks = await Marks.findOne({studentId:student._id}).select("-studentId").select("-maths")
    const project = await Projects.findOne({studentId:student._id})
    res.status(200).json({student,marks,project})
    } catch (error) {
        res.status(400).json(error)
        console.log(error)
    }
}

const teacherDetails = async (req,res)=>{
    try {
        const teacher = await User.findById(req.params.id)
    const project = await Projects.findOne({teacherId:teacher._id})
    res.status(200).json({teacher,project})
    } catch (error) {
        res.status(400).json(error)
        console.log(error)
    }
}


const approve= async (req,res)=>{
    try {
        const project = await Projects.findById(req.params.id)
if(!project){
 return res.status(404).json({message:"Project not found"})
}
// if(project.status !== "pending"){
//  return res.status(200).json({message:`Project ${project.status}`})
// }

project.status = "approved"
await project.save()
 res.status(200).json({message:` Project ${project.status}`,project})

    } catch (error) {
        
    }
}

const rejected= async (req,res)=>{
    try {
        const project = await Projects.findById(req.params.id)
if(!project){
 return res.status(404).json({message:"Project not found"})
}
// if(project.status !== "pending"){
//  return res.status(200).json({message:`Project ${project.status}`})
// }

project.status = "rejected"
await project.save()
 res.status(200).json({message:` Project ${project.status}`,project})

    } catch (error) {
        
    }
}

module.exports = {login,register,profile,marks,search,project,studentDetails,approve,rejected,teacherDetails,refreshToken}