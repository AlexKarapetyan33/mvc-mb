const path = require("path");
const fs = require("fs").promises;

class CartService {
    constructor() {
        this.filePath = path.join(__dirname, "..", "db", "cart.json");
    }

    async _readCart() {
        try {
            const data = await fs.readFile(this.filePath, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            if (error.code === 'ENOENT') {
                return []; 
            }
            throw error;
        }
    }

    async _saveCart(cart) {
        await fs.writeFile(this.filePath, JSON.stringify(cart, null, 2), "utf-8");
    }

    async getCart() {
        return await this._readCart();
    }

   async addToCart(product) {
    const cart = await this._readCart();

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.count++;
        existingProduct.price += product.price
    } else {
        cart.push({
            ...product,
            unitPrice: product.price, 
            count: 1
        });
    }

    await this._saveCart(cart);
    return cart;
}

    async removeFromCart(id) {
        let cart = await this._readCart();
        cart = cart.filter(item => item.id !== id);

        await this._saveCart(cart);
        return cart;
    }

}


module.exports.CartService = CartService
