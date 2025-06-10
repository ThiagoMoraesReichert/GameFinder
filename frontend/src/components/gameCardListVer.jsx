import { Box, Card, CardActionArea, CardMedia, Chip, IconButton, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import api from "../services/api";
import { useAuth } from "../context/authContext";


export function GameCardListVer({id, title, backgroundImage, tags=[], onRemove}){
  const navigate = useNavigate()
  const { user } = useAuth();
  const handleClick = () => {
      navigate(`/games/${id}`);
  }
  const handleRemoveList = async () => {
    try {
      await api.delete(`/user/${user._id}/gameList/${id}`);
      onRemove?.()
    } catch (err) {
      console.error("Erro ao remover jogo da lista:", err);
    }
  };
  return(
      <Card sx={{ display:'flex', width:'100%', maxHeight: 175, maxWidth: 800,position: "relative", p:1 }}>
          <CardActionArea sx={{ display: "flex", height: "100%" }} onClick={handleClick}>
              <CardMedia component="img" image={backgroundImage} sx={{ width: 200, height: "100%", objectFit: "cover", borderRadius:1 }}/>
              <Box sx={{  p: 2,  display: "flex",  flexGrow: 1, flexDirection:'column', width: "100%", justifyContent: "space-between",}}>
                  <Typography variant="h6">{title}</Typography>
                  <Box sx={{ display:'flex', gap:1, mt:2 }}>
                    {tags.slice(0, 3).map((tag, index) => (
                      <Chip key={index} label={tag.name} size="small" variant="outlined" color="primary"/>
                    ))}
                  </Box>
              </Box>
          </CardActionArea>
          <IconButton
            onClick={handleRemoveList}
            size="small"
            aria-label="remover"
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              backgroundColor: "primary",
            }}
          >
            <CloseIcon />
          </IconButton>
      </Card>
  )
}