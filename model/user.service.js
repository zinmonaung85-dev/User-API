const { v4: uuidv4 }=require("uuid");
const UserModel=require("./user.model");
const { DB }=require("./database");
const bcrypt = require("bcrypt");
const { GetUserApiResponseItemDto}=require("../dtos/get-user-api.dto");

const db=DB.create();

async function handleUserCreate(input) {

   const { email } = input;

    const pool = db.pool();

    const existingUser = await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new Error("Email already exists");
    }

     
    const hashedPassword = await bcrypt.hash(input.password, 10);
    const newId=uuidv4(); 
    const user=new UserModel(newId, input.name, input.email, hashedPassword, new Date());

    await pool.query("INSERT INTO users VALUES ($1, $2, $3,$4,$5) RETURNING *", [
        user.id,
        user.name,
        user.email,
        user.password,
        user.createdAt,
    ]);

    return user;    
}

async function getUsers() {
    const pool=db.pool();
    const queryResult=await pool.query("SELECT * FROM users");
    const rows=queryResult.rows;
    return rows.map(
        (row) =>
            new GetUserApiResponseItemDto(
                row.id,
                row.name,
                row.email,
                row.password,
                row.createdAt,
            ),          
    );   
}

module.exports = {
    handleUserCreate,
    getUsers,
};               