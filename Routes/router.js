const express=require('express')
const userController=require('../controller/userController')
const employeController=require('../controller/employeController')

const router=express.Router()

router.post('/register',userController.registerController)
router.post('/login',userController.loginController)
router.post('/addemploye',employeController.addEmployeeController)
router.get('/allemploye',employeController.getAllEmployeeController)
router.delete('/delete-employee/:id', employeController.deleteEmployee)
router.put('/edit-employee/:id', employeController.editEmployee)
router.get('/employee/:id', employeController.getSingleEmployee)

module.exports=router