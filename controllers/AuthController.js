class AuthController  {

    async getRegister(req, res, next) {
        try {
            res.render("register", {})
        } catch (error) {
            next(error)
        }
    }

    async userRegister(req, res, next){
        const newUser = req.body
        await req.app.locals.services.auth.userRegister(newUser)
        res.redirect("/auth/login")
    }

    async getLogin(req, res, next) {
    try {
        res.render("login", {});
    } catch(error) {
        next(error);
    }
}

    async userLogin(req, res, next){
        try {
            const {email, password} = req.body
        const users = await req.app.locals.services.auth.getUsers()

        const currentUser = users.find((user) => (user.email == email && user.password === password))
        if(!currentUser){
            res.status(400),send("Wrong email or password")
        }

        req.redirect("/")
        } catch (error) {
            next(error)
        }
        
    }
}

module.exports.AuthController = AuthController