class CartService {
    constructor() {
        this.cart = [];
    }

    async getCart() {
        return this.cart;
    }

    async addToCart(product) {
        const existingProduct = this.cart.find(
            item => item.id === product.id
        );

        if (existingProduct) {
            existingProduct.count++;
        } else {
            this.cart.push({
                ...product,
                count: 1
            });
        }

        return this.cart;
    }

    async removeFromCart(id) {
        this.cart = this.cart.filter(item => item.id !== id);

        return this.cart;
    }
}

module.exports.CartService = CartService;