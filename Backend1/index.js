const express = require('express')
const mongoose = require('mongoose')
const route = require('../Backend1/routes/authroute')
const morgan = require('morgan')

const app = express()

app.use(express.json())
app.use(morgan(":method :url :status"))
mongoose.connect('mongodb://localhost:27017/students')
.then(()=>{console.log("DB connected")})


// app.get("/api/users/:id", async (req,res)=>{
// try {
//     const users = await User.findById(req.params.id)
//     res.status(200).json(users)
// } catch (error) {
//     res.status(400).json(error)
// }
// })


// app.put("/api/users/:id",async (req,res)=>{
// try {
//     const updatedUser= await User.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         {new:true})
//         res.status(200).json(updatedUser)
// } catch (error) {
    
// }
// })

// app.delete("/api/users/:id",async (req,res)=>{
// try {
//     const deleteUser = await User.findByIdAndDelete(req.params.id)
// res.status(200).json(deleteUser)
// } catch (error) {
//     res.status(400).json(error)
// }
// })


app.use(route)


app.listen(3000,()=>{
console.log("Server is Running...")
})
