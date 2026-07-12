class CartController {

    async getCart(req, res, next) {
        try {
            const cart = await req.app.locals.services.cart.getCart();

            res.render("cart", { cart });

        } catch(error) {
            next(error);
        }
    }


    async addToCart(req, res, next) {
        try {
            const { id } = req.body;

            const product = await req.app.locals.services.products.getProductById(id);

            if(!product) {
                return res.status(404).send("Product not found");
            }

            await req.app.locals.services.cart.addToCart(product);

            res.redirect("/");

        } catch(error) {
            next(error);
        }
    }


    async removeFromCart(req, res, next) {
        try {
            const { id } = req.params;

            await req.app.locals.services.cart.removeFromCart(id);

            res.redirect("/cart");

        } catch(error) {
            next(error);
        }
    }
}


module.exports.CartController = CartController;