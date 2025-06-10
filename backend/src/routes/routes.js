const express = require('express')
const routes = express.Router()

const userController = require('../controllers/userController')
const gameListController = require('../controllers/gameListController')
const gameController = require('../controllers/gameController')

routes.post('/user', userController.create)
routes.get('/user', userController.read)
routes.delete("/user/:id", userController.delete)

routes.post('/login', userController.login)

routes.post('/user/:id/gameList', gameListController.create)
routes.get('/user/:id/gameList', gameListController.read)
routes.delete('/user/:id/gameList/:gameId', gameListController.delete)

routes.get('/genres', gameController.readGenres)
routes.get('/genres/:genreId/games', gameController.readGamesByGenre)
routes.get('/games', gameController.readGames)
routes.get('/games/:gameId', gameController.readGameDetail)
routes.get('/games/:gameId/screenshots', gameController.readGameScreenshots)
routes.get('/search', gameController.searchGames);
routes.get('/games/:gameId/suggested', gameController.readSuggestedGames);

module.exports = routes