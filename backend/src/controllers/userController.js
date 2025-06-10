const User = require('../models/userData')
const bcrypt = require('bcrypt')

module.exports = {

    async read(req,res){
        const userList = await User.find()

        return res.json(userList)
    },

    async create(req, res){
        const { name, password, gameList } = req.body
        const userExists = await User.findOne({ name })
        const hashedPassword = await bcrypt.hash(password, 10)

        if(!name || !password){
            return res.status(400).json({ error: "Nome/Senha está incorreto" })
        }

        if (userExists) {
            return res.status(400).json({ error: "Usuário já existe" })
        }

        const userCreate = await User.create({
            name,
            password: hashedPassword,
            gameList
        })

        return res.json(userCreate)
    },

    async delete(req,res){
        const { id } = req.params

        const userdeleted = await User.findOneAndDelete({ _id: id })

        if(userdeleted){
            return res.json(userdeleted)
        }

        return res.status(401).json({ error: "Falha ao deletar usuário" })
    },

    async login(req, res) {
        const { name, password } = req.body
        const user = await User.findOne({ name })
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!name || !password) {
            return res.status(400).json({ error: "Nome/Senha é necessário" })
        }

        if (!user) {
            return res.status(404).json({ error: "Nome/Senha está incorreto" })
        }

        if (!isPasswordValid) {
            return res.status(401).json({ error: "Nome/Senha está incorreto" })
        }

        return res.json({ message: "Sucesso ao logar", user })
}

}