const jwt = require('jsonwebtoken')


const verifyToken =(req,res,next)=>{
 const authHeader = req.headers.authorization || req.headers.Authorization

 if(!authHeader){
 return res.status(401).json({message:"Unauthorized"})
 }

 const token = authHeader.split(" ")[1]

 try {
     const payload = jwt.verify(token,"Bharath")
     req.user = payload
     next()
 } catch (error) {
    
 }

}

// const  verifyToken =(req,res,next)=>{
//   const token = req.query.token || req.headers.token
//   if(!token){
//     return res.status(401).json({message:"Invalid or Unauthorized"})
//   }
//       if (token !=="12345"){
//   return res.status(400).json({message:"Wrong token"})
//     }
//     next()

// }


const isteacher = async (req,res,next)=>{
    const role = req.headers.role
    if(!role === "Teacher"){
      return res.status(404).json({message:"unauthorized"})
    }
    next()
}
module.exports={verifyToken , isteacher}