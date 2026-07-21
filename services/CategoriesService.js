const { connectToDb, getDb } = require("../db")

let db;

connectToDb(() => {
    db = getDb()
})

class CategoriesService {

    async getCategories() {
        try {
            const categories = await db.collection("categories").find().toArray()
            return categories
        } catch (error) {
           throw error
        }
    }
}

module.exports.CategoriesService = CategoriesService