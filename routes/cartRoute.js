const express = require("express");
const { CartController } = require("../controllers/CartController");
const cartRoute = express.Router();
const cartController = new CartController()

cartRoute.get("/cart", cartController.getCart)

cartRoute.post("/cart", cartController.addToCart)

cartRoute.delete("/cart/:id", cartController.removeFromCart)

module.exports.cartRoute = cartRoute;