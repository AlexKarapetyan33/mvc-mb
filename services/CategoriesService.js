const path = require("path")
const fs = require("fs").promises

class CategoriesService {

    async getCategories() {
        try {
            const filePath = path.join(__dirname, "..", "db", "categories.json")
            const data = await fs.readFile(filePath, "utf-8")
            const categories = JSON.parse(data)
            return categories
        } catch (error) {
           throw error
        }
    }
}

module.exports.CategoriesService = CategoriesService