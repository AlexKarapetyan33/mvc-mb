const express = require("express")
const { ProductsController } = require("../controllers/productsController")
const productsController = new ProductsController()
const productsRoute = express.Router()


productsRoute.get("/", productsController.getProducts)

productsRoute.get("/product/:id", productsController.getProductById)

productsRoute.get("/categories/:category", productsController.getProductByCategory)

module.exports.productsRoute = productsRoute