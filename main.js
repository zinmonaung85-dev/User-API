const express = require("express");
const fs = require("fs");
const userController = require("./controller/user.controller");
const { DB } = require("./model/database");

const PORT = 4000;
const app = express();
const db = DB.create();

db.connect({
  host: "localhost",
  user: "postgres",
  password: "pwd",
  database: "todo_db",
  port: 5432,
});

// middleware
app.use(express.json());

app.listen(PORT, () => {
  console.log(`✅ TODO server running at http://localhost:${PORT}`);
});

app.get("/auth/register", userController.getUsers);
app.post("/auth/register", userController.createUser);
