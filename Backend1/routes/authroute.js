const router = require('express').Router()
const {login,register,profile,marks,search,project,studentDetails
    ,approve,rejected,teacherDetails,refreshToken
} = require('../controllers/authController')
const { verifyToken , isteacher} = require('../middleware/authMiddle')
const {registrationValidator} = require('../validator/bodyvaliadtor')
const {validate}=require('../validator/validatemiddle')

  const ratelimit =require('express-rate-limit')

  const limit = ratelimit({
    windowsMs:1*60*1000,
    max:3
  })

router.post("/api/login",login)
router.post("/api/refresh",refreshToken)
router.post("/api/users",registrationValidator,validate,register)
router.post("/api/marks",marks )
router.get("/api/students",search)
router.post("/api/projects",project)
router.get("/api/student/:id",verifyToken,studentDetails)
router.get("/api/teacher/:id",verifyToken,teacherDetails)
router.patch("/api/projects/:id/approve",verifyToken,isteacher,approve)
router.patch("/api/projects/:id/rejected",verifyToken,isteacher,rejected)

module.exports = router