const { connectToDb, getDb } = require("../db")

let db;

connectToDb(() => {
    db = getDb()
})

class ProductService {

    async _readProductsFile() {
        const products = await db.collection("products").find().toArray()
        return products
    }

    async getProducts(){
        return await this._readProductsFile()
    }

    async getProductById (id){
        
        const products = await this._readProductsFile()

        const product = products.find((p) => p.id === id)
        return product

    }

     async getProductByCategory(currentCategory){
        const products = await this._readProductsFile()
        
        const filteredProducts = products.filter((p) => p.categorySlug === currentCategory)
        return filteredProducts
    }
}

module.exports.ProductService = ProductService