class CartController {

    async getCart(req, res, next) {
        try {
            const cart = await req.app.locals.services.cart.getCart();

            res.render("cart", { cart });

        } catch (error) {
            next(error);
        }
    }


    async addToCart(req, res, next) {
        try {
            const { id } = req.body;

            const product = await req.app.locals.services.products.getProductById(id);

            if (!product) {
                return res.status(404).send("Product not found");
            }

            await req.app.locals.services.cart.addToCart(product);

            res.redirect("/cart");

        } catch (error) {
            next(error);
        }
    }


    async removeFromCart(req, res, next) {
        try {
            const { id } = req.params;

            await req.app.locals.services.cart.removeFromCart(id);

            res.redirect("/cart");

        } catch (error) {
            next(error);
        }
    }


    async incrementItem(req, res, next) {
        try {
            const { id } = req.params;
            const product = await req.app.locals.services.products.getProductById(id);

            if (!product) {
                return res.status(404).send("Product not found");
            }

            await req.app.locals.services.cart.addToCart(product);
            res.redirect("/cart");
        } catch (error) {
            next(error);
        }
    }

    async decrementItem(req, res, next) {
        try {
            const { id } = req.params;
            const cartService = req.app.locals.services.cart;


            const cart = await cartService.getCart();
            const item = cart.find(product => product.id === id);
            const product = await req.app.locals.services.products.getProductById(id);

            if (!item) {
                return res.redirect("/cart");
            }

            if (item.count > 1) {

                item.count--;
                item.price -= product.price
                await cartService._saveCart(cart)
            } else {

                await cartService.removeFromCart(id)
            }

            res.redirect("/cart");
        } catch (error) {
            next(error);
        }
    }

}


module.exports.CartController = CartController;