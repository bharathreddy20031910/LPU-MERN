const {body} = require('express-validator')

 const registrationValidator =[
    body("email")
    .isEmail()
    .withMessage("Invalaid mail"),

    body("password")
    .isLength({min:6})
    .withMessage("Invalid Password")
 ]

 module.exports={registrationValidator}