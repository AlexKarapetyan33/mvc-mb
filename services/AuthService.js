const path = require("path");
const fs = require("fs").promises;

class AuthService {

    async getUsers() {
        const filePath = path.join(__dirname, "..", "db", "users.json")
        const data = await fs.readFile(filePath, "utf-8")
        const users = JSON.parse(data)
        return users
    }

    async userRegister(newUser) {
        const users = await this.getUsers()
        const filePath = path.join(__dirname, "..", "db", "users.json")

        users.push({
            id: Date.now(),
            name: newUser.name,
            email: newUser.email,
            password: newUser.password,
            session: false
        })

        await fs.writeFile(filePath, JSON.stringify(users, null, 2), "utf-8")
        return users
    }
}

module.exports.AuthService = AuthService