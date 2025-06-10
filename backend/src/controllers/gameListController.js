const User = require('../models/userData')
const axios = require('axios')

module.exports = {

  async create(req, res) {
    const { id } = req.params
    const { gameId } = req.body

    try {
      const user = await User.findById(id)
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' })

      if (user.gameList.includes(gameId)) {
        return res.status(400).json({ error: 'Jogo já está na lista' })
      }

      user.gameList.push(gameId)
      await user.save()

      return res.status(200).json({ message: 'Jogo adicionado com sucesso' })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ error: 'Erro ao adicionar jogo' })
    }
  },

  async delete(req, res) {
    const { id, gameId } = req.params

    try {
      const user = await User.findById(id)
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' })

      user.gameList = user.gameList.filter(id => id !== parseInt(gameId, 10))
      await user.save()

      return res.status(200).json({ message: 'Jogo removido com sucesso' })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ error: 'Erro ao remover jogo' })
    }
  },

  async read(req, res) {
    const { id } = req.params

    try {
      const user = await User.findById(id)
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' })

      const gameIds = user.gameList

      const requests = gameIds.map(gameId =>
        axios.get(`https://api.rawg.io/api/games/${gameId}?key=${process.env.RAWG_API_KEY}`)
      )

      const responses = await Promise.all(requests)
      const gameData = responses.map(r => r.data)

      return res.status(200).json(gameData)
    } catch (err) {
      console.error(err)
      return res.status(500).json({ error: 'Erro ao carregar lista' })
    }
  }
}