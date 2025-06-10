import { Box, CircularProgress, Divider, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext";
import api from "../services/api";
import { GameCardListVer } from "../components/gameCardListVer";

export function GameListPage(){
    const { user } = useAuth();

    const [loading, setLoading] = useState(true);
    const [gameList, setGameList] = useState([])  

    useEffect(() => {
  const fetchGameList = async () => {
    try {
      const response = await api.get(`/user/${user._id}/gameList`);
      const idList = response.data

      const gameDetailsPromises = idList.map((game) =>
        api.get(`/games/${game.id}`).then((res) => res.data)
      );

      const detailedGames = await Promise.all(gameDetailsPromises);
      setGameList(detailedGames)
    } catch (error) {
      console.error("Erro ao buscar lista de jogos:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchGameList();
}, [user]);

  if (loading) return (
      <Box sx={{ display: 'flex', justifyContent: 'center',alignItems: 'center', height: '100%'}}>
          <CircularProgress />
      </Box>
  )

    return(
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 6 },
          mt: 5,
          width: "100%",
          maxWidth: 800,
          mx: "auto"
        }}
      >
        <Typography variant="h4" mb={5}>Fila de jogos</Typography>
        {gameList.map((game) => (
          <Box key={game.id} width={"100%"}>
            <GameCardListVer
              id={game.id}
              title={game.name}
              backgroundImage={game.background_image}
              tags={game.tags}
              onRemove={() =>
                setGameList((prevList) => prevList.filter((g) => g.id !== game.id))
              }
            />
            <Divider sx={{ my: 3 }} />
          </Box>
        ))}
      </Box>
    )
}