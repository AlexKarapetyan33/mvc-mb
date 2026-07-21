const { connectToDb, getDb } = require("../db")

let db;

connectToDb(() => {
    db = getDb()
})

class CartService {

    async readCart() {
        try {
            const cartdb = await db.collection("cart").find().toArray()
            return cartdb
        } catch (error) {
            throw error;
        }
    }


    async saveCart(product) {
        try {
            await db.collection("cart").updateOne(
                { id: product.id },
                { $set: product },
                { upsert: true }
            );
        } catch (error) {
            throw error;
        }
    }


    async getCart() {
        return await this.readCart();
    }

    async addToCart(product) {
    try {

        const {id, price, ...aboutProduct} = product
        await db.collection("cart").updateOne(
            { id: id}, 

            { 

                $inc: { 
                    count: 1, 
                    price: price
                },

                $setOnInsert: { 
                    ...aboutProduct,
                    unitPrice: price
                }
            },
            { upsert: true } 
        );

        return await this.readCart();
    } catch (error) {
        throw error;
    }
}


    async removeFromCart(id) {
        await db.collection("cart").deleteOne({id: id})

        const updatedCart = await this.readCart()

        return updatedCart
    }

}


module.exports.CartService = CartService
