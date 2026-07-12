const path = require("path")
const fs = require("fs").promises

class ProductService {

    async _readProductsFile() {
        const filepath = path.join(__dirname, "..", "db", "products.json")
        const data = await fs.readFile(filepath, "utf-8")
        return JSON.parse(data)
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