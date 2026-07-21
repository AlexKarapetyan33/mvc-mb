const { connectToDb, getDb } = require("../db")

let db;

connectToDb(() => {
    db = getDb()
})

class AuthService {

    async getUsers() {
        const users = await db.collection("users").find().toArray()
        return users
    }

    async userRegister(newUser) {
        const users = await this.getUsers()

        const user = {
            id: Date.now(),
            name: newUser.name,
            email: newUser.email,
            password: newUser.password,
            session: false
        }

        await db.collection("users").insertOne(user)
        return await this.getUsers()
    }
}

module.exports.AuthService = AuthService