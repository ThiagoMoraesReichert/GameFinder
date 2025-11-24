const axios = require('axios')
const User = require('../src/models/userData')
const controller = require('../src/controllers/gameListController')

jest.mock('axios')
jest.mock('../src/models/userData')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

describe('Game List Controller', () => {

  //! CREATE
  describe('create()', () => {
    it('deve adicionar um jogo com sucesso', async () => {
      const req = {
        params: { id: '123' },
        body: { gameId: 10 }
      }
      const res = mockRes()

      const mockUser = {
        gameList: [],
        save: jest.fn()
      }

      User.findById.mockResolvedValue(mockUser)

      await controller.create(req, res)

      expect(mockUser.gameList).toContain(10)
      expect(mockUser.save).toHaveBeenCalled()
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ message: 'Jogo adicionado com sucesso' })
    })

    it('deve retornar erro se o usuário não for encontrado', async () => {
      const req = {
        params: { id: 'not_found' },
        body: { gameId: 10 }
      }
      const res = mockRes()

      User.findById.mockResolvedValue(null)

      await controller.create(req, res)

      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith({ error: 'Usuário não encontrado' })
    })

    it('deve impedir adicionar jogo repetido', async () => {
      const req = {
        params: { id: '123' },
        body: { gameId: 5 }
      }
      const res = mockRes()

      const mockUser = {
        gameList: [5],
        save: jest.fn()
      }

      User.findById.mockResolvedValue(mockUser)

      await controller.create(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ error: 'Jogo já está na lista' })
    })

    it('deve tratar erros inesperados', async () => {
      const req = { params: { id: '123' }, body: { gameId: 5 } }
      const res = mockRes()

      User.findById.mockRejectedValue(new Error('DB error'))

      await controller.create(req, res)

      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith({ error: 'Erro ao adicionar jogo' })
    })
  })

  //! DELETE
  describe('delete()', () => {
    it('deve remover um jogo com sucesso', async () => {
      const req = {
        params: { id: '123', gameId: '5' }
      }
      const res = mockRes()

      const mockUser = {
        gameList: [1, 5, 9],
        save: jest.fn()
      }

      User.findById.mockResolvedValue(mockUser)

      await controller.delete(req, res)

      expect(mockUser.gameList).toEqual([1, 9])
      expect(mockUser.save).toHaveBeenCalled()
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ message: 'Jogo removido com sucesso' })
    })

    it('deve retornar erro caso o usuário não exista', async () => {
      const req = { params: { id: '999', gameId: '10' } }
      const res = mockRes()

      User.findById.mockResolvedValue(null)

      await controller.delete(req, res)

      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith({ error: 'Usuário não encontrado' })
    })

    it('deve tratar erros inesperados', async () => {
      const req = { params: { id: 'err', gameId: '10' } }
      const res = mockRes()

      User.findById.mockRejectedValue(new Error('DB fail'))

      await controller.delete(req, res)

      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith({ error: 'Erro ao remover jogo' })
    })
  })

  //! READ
  describe('read()', () => {
    it('deve retornar lista de jogos com sucesso', async () => {
      const req = { params: { id: '123' } }
      const res = mockRes()

      const mockUser = {
        gameList: [10, 20]
      }

      User.findById.mockResolvedValue(mockUser)

      axios.get.mockResolvedValueOnce({ data: { id: 10, name: 'Game A' } })
      axios.get.mockResolvedValueOnce({ data: { id: 20, name: 'Game B' } })

      await controller.read(req, res)

      expect(axios.get).toHaveBeenCalledTimes(2)
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith([
        { id: 10, name: 'Game A' },
        { id: 20, name: 'Game B' }
      ])
    })

    it('deve retornar erro caso o usuário não exista', async () => {
      const req = { params: { id: '404' } }
      const res = mockRes()

      User.findById.mockResolvedValue(null)

      await controller.read(req, res)

      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith({ error: 'Usuário não encontrado' })
    })

    it('deve tratar erros inesperados', async () => {
      const req = { params: { id: 'err' } }
      const res = mockRes()

      User.findById.mockRejectedValue(new Error('DB error'))

      await controller.read(req, res)

      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith({ error: 'Erro ao carregar lista' })
    })
  })
})
