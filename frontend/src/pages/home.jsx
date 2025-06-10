import { useEffect, useState } from "react"
import api from "../services/api"
import { CardCarousel } from "../components/cardCarousel"
import { Box, CircularProgress, Collapse, IconButton } from "@mui/material"
import { SearchBar } from "../components/searchBar"
import { Filter } from "../components/filter"
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function Home() {
  const [genresWithGames, setGenresWithGames] = useState([])
  const [filteredGenres, setFilteredGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  }; 

  const handleFilterChange = (selectedIds) => {
    if (selectedIds.length === 0) {
      setFilteredGenres(genresWithGames);
    } else {
      const filtered = genresWithGames.filter((genre) =>
        selectedIds.includes(genre.id)
      );
      setFilteredGenres(filtered);
    }
  };

    useEffect(() => {
    const fetchGenresAndGames = async () => {
      try {
        const genresRes = await api.get("/genres");
        const genres = genresRes.data;
        const gamesPromises = genres.map((genre) =>
          api
            .get(`/genres/${genre.id}/games`)
            .then((res) => ({ ...genre, games: res.data }))
            .catch((err) => ({ ...genre, games: [], error: true }))
        );
        const result = await Promise.all(gamesPromises);
        setGenresWithGames(result);
        setFilteredGenres(result);
      } catch (err) {
        console.error("Erro ao carregar gêneros ou jogos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGenresAndGames();
  }, []);
    
    if (loading) return (
      <Box 
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
      }}>
        <CircularProgress color="primary" />
      </Box>
    );

    return (
      <Box sx={{ padding: '20px' }}>
        <Box sx={{ justifyContent: 'center', alignItems:'center', display:'flex', px: '25%' }}>
          <SearchBar/>
          <IconButton onClick={handleToggle}>
          <ExpandMoreIcon
            sx={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
            }}
          />
        </IconButton>
        </Box>
        <Box>
          <Collapse in={open}>
            <Box width={'100%'} sx={{ justifyContent: 'center', alignItems:'center', display:'flex', px: '25%' }}>
              <Filter genres={genresWithGames} onFilterChange={handleFilterChange} />
            </Box>
          </Collapse>
        </Box>
        {filteredGenres.map((genre) => (
          <div key={genre.id} style={{ marginBottom: '30px' }}>
            <h2>{genre.name}</h2>
            {genre.games.length === 0 ? (
              <p style={{ color: 'gray' }}>Nenhum jogo encontrado</p>
            ) : (
              <CardCarousel games={genre.games} />
            )}
          </div>
        ))}
      </Box>
    )
}  