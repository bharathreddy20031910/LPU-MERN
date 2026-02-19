const mongoose = require('mongoose')

const schema =new mongoose.Schema({
    title:String,
    photo:[String]
},{timestamps:true})

module.exports=mongoose.model("Images",schema)

