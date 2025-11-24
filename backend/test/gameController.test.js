const axios = require('axios');
const { translateText } = require('../src/services/translateService');
const gameController = require('../src/controllers/gameController');

jest.mock('axios');
jest.mock('../src/services/translateService');

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('gameController', () => {
  afterEach(() => jest.clearAllMocks());

  //! readGenres
  it('deve traduzir e retornar gêneros', async () => {
    const req = {};
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { results: [{ id: 1, name: 'Action' }] },
    });
    translateText.mockResolvedValue('Ação');

    await gameController.readGenres(req, res);

    expect(axios.get).toHaveBeenCalled();
    expect(translateText).toHaveBeenCalledWith('Action');
    expect(res.json).toHaveBeenCalledWith([{ id: 1, name: 'Ação' }]);
  });

  //! readGamesByGenre
  it('deve retornar lista de jogos por gênero', async () => {
    const req = { params: { genreId: 'action' } };
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { results: [{ id: 10, name: 'Game X' }] },
    });

    await gameController.readGamesByGenre(req, res);

    expect(axios.get).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith([{ id: 10, name: 'Game X' }]);
  });

  //! readGames
  it('deve retornar lista de jogos', async () => {
    const req = {};
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { results: [{ id: 2, name: 'Zelda' }] },
    });

    await gameController.readGames(req, res);

    expect(res.json).toHaveBeenCalledWith([{ id: 2, name: 'Zelda' }]);
  });

  //! readGameDetail
  it('deve traduzir descrição e retornar jogo', async () => {
    const req = { params: { gameId: 5 } };
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { id: 5, description: '<p>An incredible game</p>' },
    });
    translateText.mockResolvedValue('Um jogo incrível');

    await gameController.readGameDetail(req, res);

    expect(translateText).toHaveBeenCalledWith('An incredible game');
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ id: 5, description: 'Um jogo incrível' })
    );
  });

  //! readGameScreenshots
  it('deve retornar screenshots do jogo', async () => {
    const req = { params: { gameId: 77 } };
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { results: [{ image: 'screenshot1.jpg' }] },
    });

    await gameController.readGameScreenshots(req, res);

    expect(res.json).toHaveBeenCalledWith([{ image: 'screenshot1.jpg' }]);
  });

  //! searchGames
  it('deve retornar resultados da pesquisa', async () => {
    const req = { query: { query: 'Zelda' } };
    const res = mockRes();

    axios.get.mockResolvedValue({
      data: { results: [{ id: 10, name: 'Zelda' }] },
    });

    await gameController.searchGames(req, res);

    expect(axios.get).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith([{ id: 10, name: 'Zelda' }]);
  });

  it('deve retornar erro 400 se query não for passada', async () => {
    const req = { query: {} };
    const res = mockRes();

    await gameController.searchGames(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Query é necessária' });
  });

  //! readSuggestedGames
  it('deve retornar jogos sugeridos com base em gêneros e devs', async () => {
    const req = { params: { gameId: 1 } };
    const res = mockRes();

    const baseGame = {
      id: 1,
      tags: [{ slug: 'rpg' }],
      genres: [{ slug: 'fantasy' }],
      developers: [{ slug: 'nintendo' }],
    };

    const devGames = [{ id: 2, name: 'DevGame' }];
    const genreGames = [{ id: 3, name: 'GenreGame' }];

    axios.get
      .mockResolvedValueOnce({ data: baseGame })
      .mockResolvedValueOnce({ data: { results: devGames } })
      .mockResolvedValueOnce({ data: { results: genreGames } })
      .mockResolvedValueOnce({
        data: {
          id: 2,
          name: 'DevGame',
          tags: [{ slug: 'rpg' }],
          genres: [{ slug: 'fantasy' }],
          developers: [{ slug: 'nintendo' }],
          background_image: 'img.jpg',
          rating: 4,
          released: '2020-01-01',
        },
      })
      .mockResolvedValueOnce({
        data: {
          id: 3,
          name: 'GenreGame',
          tags: [{ slug: 'other' }],
          genres: [{ slug: 'fantasy' }],
          developers: [{ slug: 'otherdev' }],
          background_image: 'img2.jpg',
          rating: 3,
          released: '2019-01-01',
        },
      });

    await gameController.readSuggestedGames(req, res);

    expect(axios.get).toHaveBeenCalledTimes(5);
    expect(res.json).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          score: expect.any(Number),
        }),
      ])
    );
  });
});
