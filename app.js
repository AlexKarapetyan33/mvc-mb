const express = require("express")
const methodOverride = require("method-override")
const { productsRoute } = require("./routes/productsRoute")
const { ProductService } = require("./services/productsService")
const { cartRoute } = require("./routes/cartRoute")
const { CartService } = require("./services/CartService")
const { CategoriesService } = require("./services/CategoriesService")
const { authRoute } = require("./routes/authRoute")
const { AuthService } = require("./services/AuthService")
const authSevice = new AuthService()
const catergoriesService = new CategoriesService()
const cartService = new CartService()
const productService = new ProductService()
const app = express()
const PORT = 4000


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride("_method"))
app.use(express.static("public"));
app.set("view engine", "ejs")
app.use("/", productsRoute)
app.use("/", cartRoute)
app.use("/", authRoute)


app.locals.services = {
    products: productService,
    cart : cartService,
    categories : catergoriesService,
    auth : authSevice
}

app.listen(PORT, () => {
    console.log("Server is running")
})