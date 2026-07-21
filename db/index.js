const { MongoClient } = require("mongodb");

const URL = "mongodb://localhost:27017/products"

let db;

module.exports = {
     connectToDb(cb){
        MongoClient.connect(URL)
            .then((client) => {
                db = client.db()
                cb()
            })
    },

    getDb(){
        return db
    }
}