//  Importando express
import express from "express";

// Importando el controlador de usuarios
import getUsers from "./users.controller.js";

// Creando un enrutador de express
const userRouter = express.Router();

//Enrutando GET "/users"
usersRouter.get("/", getUsers);

// Exportando el enrutador
export default userRouter;
