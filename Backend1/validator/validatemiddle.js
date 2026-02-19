const {validateResult} = require('express-validator')


const validate=(req,res,next)=>{

    const errors= validateResult(req)
    if(!errors.isEmpty()){
 return res.status(400).json({
    sucess:false,
    errors:errors.array()
 })
    }
}

module.exports={validate}