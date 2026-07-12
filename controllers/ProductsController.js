
class ProductsController {

    async getProducts(req, res, next) {
        try {
            const products = await req.app.locals.services.products.getProducts()
            const categories = await req.app.locals.services.categories.getCategories()
            res.render("index", { products, categories })
        } catch (error) {
            next(error)
        }
    }

    async getProductById(req, res, next) {
        try {
            const { id } = req.params
            const product = await req.app.locals.services.products.getProductById(id)

            if (!product) {
                return res.status(400).send("not-found")
            }
            res.render("product", { product })

        } catch (error) {
            next(error)
        }
    }

    async getProductByCategory(req, res, next) {
        try {
            const { category } = req.params
            const categories = await req.app.locals.services.categories.getCategories()
            const currentCategory = categories.find((c) => c.slug === category)

            if(!currentCategory){
                return res.status(400).send("Category Not Found")
            }

             const products = await req.app.locals.services.products.getProductByCategory(currentCategory.slug)
             res.render("index", {categories, products})

        } catch (error) {
            next(error)
        }
    }
    
}

module.exports.ProductsController = ProductsController