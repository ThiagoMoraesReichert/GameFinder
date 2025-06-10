import { Box, Card, CardActionArea, CardContent, CardMedia, Skeleton, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Slider from "react-slick";


export function GameCard({id, title, backgroundImage}){
    const navigate = useNavigate()
    const [hovered, setHovered] = useState(false);
    const [screenshots, setScreenshots] = useState([]);

    const handleClick = () => {
        navigate(`/games/${id}`);
    };  

    const handleMouseEnter = async () => {
    setHovered(true);
    if (screenshots.length === 0) {
      try {
        const res = await api.get(`/games/${id}/screenshots`);
        setScreenshots(res.data);
      } catch (err) {
        console.error('Erro ao buscar screenshots:', err);
      }
    }
  };

    const handleMouseLeave = () => {
        setHovered(false);
    };

    return(
        <Card sx={{ maxWidth: 345, height:270, width:'100%' }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} >
            <CardActionArea sx={{ height:'100%' }} onClick={handleClick}>
                {!hovered ? (
                    <CardMedia
                        component="img"
                        height="160"
                        image={backgroundImage}
                    />
                ) : (
                    <Box sx={{ height: 160, width: '100%' }}>
                        {screenshots.length > 0 ? (
                            <Slider
                                dots={false}
                                infinite={true}
                                slidesToShow={1}
                                slidesToScroll={1}
                                autoplay={true}
                                speed={500}
                                autoplaySpeed={1500}
                                pauseOnHover={false}
                                swipe={false}
                            >
                            {screenshots.map((shot) => (
                                <Box
                                    key={shot.id}
                                    component="img"
                                    src={shot.image}
                                    alt="screenshot"    
                                    sx={{
                                         width: '100%',
                                         height: '160px',
                                         objectFit: 'cover',
                                         display: 'block',
                                    }}
                                />
                            ))}
                          </Slider>
                        ) : (
                          <Skeleton sx={{ height: 160 }} animation="wave" variant="rectangular" />
                        )}
                    </Box>
                )}
                <CardContent sx={{ height: '100%' }}>
                    <Typography variant="h5">
                        {title}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}