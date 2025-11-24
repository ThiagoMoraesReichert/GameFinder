const User = require('../src/models/userData')
const bcrypt = require('bcrypt')
const controller = require('../src/controllers/userController')

jest.mock('../src/models/userData')
jest.mock('bcrypt')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

describe("User Controller", () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  //! READ
  describe("read()", () => {
    it("deve retornar lista de usuários", async () => {
      const req = {}
      const res = mockRes()
      const users = [{ name: "Teste" }]

      User.find.mockResolvedValue(users)

      await controller.read(req, res)

      expect(User.find).toHaveBeenCalled()
      expect(res.json).toHaveBeenCalledWith(users)
    })
  })

  //! CREATE
  describe("create()", () => {
    it("deve retornar erro se faltar nome ou senha", async () => {
      const req = { body: { name: "", password: "" } }
      const res = mockRes()

      await controller.create(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ error: "Nome/Senha incorreto" })
    })

    it("deve retornar erro se o usuário já existir", async () => {
      const req = { body: { name: "teste", password: "123" } }
      const res = mockRes()

      User.findOne.mockResolvedValue({ name: "teste" })

      await controller.create(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ error: "Usuário já existe" })
    })

    it("deve criar um novo usuário", async () => {
      const req = { body: { name: "novo", password: "senha", gameList: [] } }
      const res = mockRes()

      User.findOne.mockResolvedValue(null)
      bcrypt.hash.mockResolvedValue("hashed123")
      User.create.mockResolvedValue({ name: "novo" })

      await controller.create(req, res)

      expect(bcrypt.hash).toHaveBeenCalledWith("senha", 10)
      expect(User.create).toHaveBeenCalledWith({
        name: "novo",
        password: "hashed123",
        gameList: []
      })

      expect(res.json).toHaveBeenCalledWith({ name: "novo" })
    })
  })

  //! DELETE
  describe("delete()", () => {
    it("deve deletar usuário existente", async () => {
      const req = { params: { id: "123" } }
      const res = mockRes()

      User.findOneAndDelete.mockResolvedValue({ _id: "123" })

      await controller.delete(req, res)

      expect(User.findOneAndDelete).toHaveBeenCalledWith({ _id: "123" })
      expect(res.json).toHaveBeenCalledWith({ _id: "123" })
    })

    it("deve retornar erro se falhar ao deletar", async () => {
      const req = { params: { id: "123" } }
      const res = mockRes()

      User.findOneAndDelete.mockResolvedValue(null)

      await controller.delete(req, res)

      expect(res.status).toHaveBeenCalledWith(401)
      expect(res.json).toHaveBeenCalledWith({ error: "Falha ao deletar usuário" })
    })
  })

  //! LOGIN
  describe("login()", () => {
    it("deve retornar erro se faltar nome ou senha", async () => {
      const req = { body: { name: "", password: "" } }
      const res = mockRes()

      await controller.login(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ error: "Nome/Senha é necessário" })
    })

    it("deve retornar erro se o usuário não existir", async () => {
      const req = { body: { name: "teste", password: "123" } }
      const res = mockRes()

      User.findOne.mockResolvedValue(null)

      await controller.login(req, res)

      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith({ error: "Nome/Senha incorreto" })
    })

    it("deve retornar erro se a senha estiver errada", async () => {
      const req = { body: { name: "teste", password: "123" } }
      const res = mockRes()

      User.findOne.mockResolvedValue({ name: "teste", password: "hashed" })
      bcrypt.compare.mockResolvedValue(false)

      await controller.login(req, res)

      expect(res.status).toHaveBeenCalledWith(401)
      expect(res.json).toHaveBeenCalledWith({ error: "Nome/Senha incorreto" })
    })

    it("deve logar com sucesso", async () => {
      const req = { body: { name: "teste", password: "123" } }
      const res = mockRes()

      User.findOne.mockResolvedValue({ name: "teste", password: "hashed123" })
      bcrypt.compare.mockResolvedValue(true)

      await controller.login(req, res)

      expect(res.json).toHaveBeenCalledWith({
        message: "Sucesso ao logar",
        user: { name: "teste", password: "hashed123" }
      })
    })
  })

})
