const employe = require("../model/employeModel")

exports.addEmployeeController = async (req, res) => {

    console.log("Inside addEmployeeController")

    const { name, email, phone, department, role, joiningDate } = req.body

    try {

        const existingEmployee = await employe.findOne({ email })

        if (existingEmployee) {
            res.status(409).json("Employee already exists")
        }

        else {

            const newEmployee = new employe({
                name,
                email,
                phone,
                department,
                role,
                joiningDate
            })

            await newEmployee.save()

            res.status(200).json(newEmployee)

        }

    } catch (err) {

        res.status(500).json(err)

    }

}

exports.getAllEmployeeController=async(req,res)=>{
    console.log("inside getAllEmployeeController");

    try{
      const employeList=await employe.find()
       res.status(200).json(employeList)
    }catch(err){

        res.status(500).json(err)

    }
    
}

exports.deleteEmployee = async (req,res)=>{
  const {id} = req.params

  try{
    await employe.findByIdAndDelete(id)
    res.status(200).json("Employee deleted successfully")
  }
  catch(err){
    res.status(500).json(err)
  }
}

exports.editEmployee = async(req,res)=>{

  const {id} = req.params
  const {name,email,phone,department,role,joiningDate} = req.body

  try{

    const updatedEmployee = await employe.findByIdAndUpdate(
      id,
      {name,email,phone,department,role,joiningDate},
      {new:true}
    )

    res.status(200).json(updatedEmployee)

  }
  catch(err){
    res.status(500).json(err)
  }

}

exports.getSingleEmployee = async (req, res) => {

    const { id } = req.params

    try {

        const employee = await employe.findById(id)

        res.status(200).json(employee)

    } catch (err) {
        res.status(500).json(err)
    }

}