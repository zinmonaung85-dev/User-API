const CreateUserDto=require("../dtos/create-user.dto");
const todoService=require("../model/user.service");
const z=require("zod");

async function createUser(req, res) {
    try{
        const body=req.body;
        const input=CreateUserDto.parse(body);

        const createdUser=await todoService.handleUserCreate(input);

        return res.status(201).json({ id: createdUser.id });  
    }catch (err) {
        if (err instanceof z.ZodError) {
            console.log(err);
            return res.status(400).json({
                message: `Invalid data in ${err.issues.map((issue) => issue.path[0])}`,
            });
        }
        console.log("internal",err);
        return res.status(500).json({ message: err.message });       
    }   
}

async function getUsers(req,res) {
    try{
        const users= await todoService.getUsers();

        return res.status(200).json({ data: users });   
    }catch (err) {
        console.log(err);
        return res
        .status(500)
        .json({ message: err.message ?? "Internal server error"});
    }
    
}




module.exports={
    createUser,
    getUsers,
};