const express = require("express")
const { AuthController } = require("../controllers/AuthController")
const authRoute = express.Router()
const authcontroller = new AuthController()

authRoute.get("/auth/register", authcontroller.getRegister)
authRoute.post("/auth/register/:id", authcontroller.userRegister)

authRoute.get("/auth/login", authcontroller.getLogin)
authRoute.post("/auth/rlogin", authcontroller.userLogin)

module.exports.authRoute = authRoute