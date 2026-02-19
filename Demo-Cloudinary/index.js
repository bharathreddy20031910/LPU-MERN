const express = require ('express')
const  mongoose = require('mongoose')
const multer = require('multer')
const Image = require('./Schema')
const path = require('path')
const { CloudinaryStorage } = require('multer-storage-cloudinary')
const cloudinary = require('cloudinary').v2
const ratelimit = require('express-rate-limit')
const app= express()

mongoose.connect("mongodb://localhost:27017/Images").then(()=>console.log("DB connected"))

// const storage = multer.diskStorage({
//     destination:(req , file,cb)=>{
//       cb(null,"uploads/")
//     },
//     filename:(req,file,cd)=>{
//         cd(null,Date.now()+"-"+file.originalname)
//     }
// })

const limiter= ratelimit({
    windowMs:15*60*1000,
    max:5
})

cloudinary.config({
    cloud_name:"dc4gf8qle",
    api_key:"698711661941846",
    api_secret:"ErwQ0Bk92DOTZX0f3oaWJR-7Ksk"
})

const storage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"uploads",
        resource_type:"raw",
        allowed_formats:["pdf"]
    }
})

const upload = multer({storage})

app.post("/upload",upload.array("images" ,5),async (req,res)=>{

try {
     const Imagepath = req.files.map(file=>file.path)

     const details = await Image.create({
        title:req.body.title,
        photo:Imagepath
     })
     res.status(200).json(details)
} catch (error) {
    res.json(error)
}
})

app.listen(3000,()=>{
console.log("Server Running...")
})