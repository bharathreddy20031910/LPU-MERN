const mongoose = require('mongoose')

const marksSchema = new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    maths:{
        type:Number,
        required:true
    },
     science:{
        type:Number,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("Marks" , marksSchema)