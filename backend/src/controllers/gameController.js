const axios = require('axios');
const { translateText } = require('../services/translateService');

module.exports = {
   async readGenres(req, res) {
    try {
      const response = await axios.get(`https://api.rawg.io/api/genres?key=${process.env.RAWG_API_KEY}`);
      const genres = await Promise.all(
        response.data.results.map(async (genre) => {
          const translatedName = await translateText(genre.name);
          return { ...genre, name: translatedName };
        })
      );
      return res.json(genres);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao carregar categorias' });
    }
  },
  async readGamesByGenre(req, res) {
      const { genreId } = req.params
      try {
        const response = await axios.get(`https://api.rawg.io/api/games?genres=${genreId}&key=${process.env.RAWG_API_KEY}`)
        return res.json(response.data.results)
      } catch (error) {
        console.error(error)
        return res.status(500).json({ error: 'Erro ao carregar jogos por categorias' })
      }
  },
  async readGames(req, res) {
      try {
        const response = await axios.get(`https://api.rawg.io/api/games?key=${process.env.RAWG_API_KEY}`)
        return res.json(response.data.results)
      } catch (error) {
        console.error(error)
        return res.status(500).json({ error: 'Erro ao carregar jogos' })
      }
  },
  async readGameDetail(req, res) {
    const { gameId } = req.params;

  try {
    const response = await axios.get(`https://api.rawg.io/api/games/${gameId}?key=${process.env.RAWG_API_KEY}`);
    const game = response.data;

    const cleanDescription = game.description?.replace(/<[^>]+>/g, '') || '';

    const translatedDescription = await translateText(cleanDescription);

    const translatedGame = {
      ...game,
      description: translatedDescription,
    };

    return res.json(translatedGame);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao carregar detalhes do jogo' });
    }
  },
  async readGameScreenshots(req, res) {
    const { gameId } = req.params
    
    try {
      const response = await axios.get(`https://api.rawg.io/api/games/${gameId}/screenshots?key=${process.env.RAWG_API_KEY}`)
      return res.json(response.data.results)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: 'Erro ao carregar screenshots' })
    }
  },
  async searchGames(req, res) {
    const { query } = req.query;
      
    if (!query) {
      return res.status(400).json({ error: 'Query é necessária' });
    }
  
    try {
      const response = await axios.get(`https://api.rawg.io/api/games`, {
        params: {
          key: process.env.RAWG_API_KEY,
          search: query,
        }
      });
    
      return res.json(response.data.results);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao pesquisar jogos' });
    }
  },
  async readSuggestedGames(req, res) {
   const { gameId } = req.params;

  try {
    const baseResponse = await axios.get(`https://api.rawg.io/api/games/${gameId}?key=${process.env.RAWG_API_KEY}`);
    const baseGame = baseResponse.data;

    const baseTags = baseGame.tags.map(tag => tag.slug);
    const baseGenres = baseGame.genres.map(genre => genre.slug);
    const baseDevs = baseGame.developers.map(dev => dev.slug);

    const devSlug = baseDevs[0];
    const devGamesResponse = await axios.get(`https://api.rawg.io/api/games?developers=${devSlug}&page_size=20&key=${process.env.RAWG_API_KEY}`);
    const devGames = devGamesResponse.data.results;

    const genreSlug = baseGenres[0];
    const genreGamesResponse = await axios.get(`https://api.rawg.io/api/games?genres=${genreSlug}&page_size=40&key=${process.env.RAWG_API_KEY}`);
    const genreGames = genreGamesResponse.data.results;

    const combinedGamesMap = new Map();

    [...devGames, ...genreGames].forEach(game => {
      if (game.id !== baseGame.id && !combinedGamesMap.has(game.id)) {
        combinedGamesMap.set(game.id, game);
      }
    });

    const combinedGames = Array.from(combinedGamesMap.values());

    const detailedGames = await Promise.all(
      combinedGames.map(async game => {
        try {
          const detail = await axios.get(`https://api.rawg.io/api/games/${game.id}?key=${process.env.RAWG_API_KEY}`);
          return detail.data;
        } catch (e) {
          console.error(`Erro ao carregar detalhes do jogo ${game.id}:`, e.message);
          return null;
        }
      })
    );

    const recommendations = detailedGames
      .filter(game => game)
      .map(game => {
        const tags = game.tags.map(tag => tag.slug);
        const genres = game.genres.map(genre => genre.slug);
        const devs = game.developers.map(dev => dev.slug);

        const commonTags = tags.filter(tag => baseTags.includes(tag)).length;
        const commonGenres = genres.filter(g => baseGenres.includes(g)).length;
        const sameDev = devs.some(d => baseDevs.includes(d)) ? 1 : 0;

        const score = (commonTags * 3) + (commonGenres * 1.5) + (sameDev * 5);

        return {
          id: game.id,
          name: game.name,
          background_image: game.background_image,
          rating: game.rating,
          released: game.released,
          score,
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    return res.json(recommendations);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao carregar jogos sugeridos' });
  }
  }
}