import { Box, Button, Chip, CircularProgress, Grid, Paper, Typography } from "@mui/material"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../services/api"
import DOMPurify from 'dompurify';
import Slider from 'react-slick'
import { ChevronLeft, ChevronRight, TurnedIn, TurnedInNot } from "@mui/icons-material";
import { GameCard } from "../components/gameCard";
import { useAuth } from "../context/authContext";


export function GameDetail(){
    const { id } = useParams()
    const { user } = useAuth();
    const navigate = useNavigate();

    const [game, setGame] = useState(null)
    const [loading, setLoading] = useState(true)
    const [nav1, setNav1] = useState(null)
    const [nav2, setNav2] = useState(null)
    const [screenshots, setScreenshots] = useState([])
    const [platforms, setPlatforms] = useState([])
    const [genres, setGenres] = useState([])
    const [suggestedGames, setSuggestedGames] = useState([]);
    const [tags, setTags] = useState([]);
    const [showAllTags, setShowAllTags] = useState(false);
    const [isInList, setIsInList] = useState(false);
    const [loadingSuggested, setLoadingSuggested] = useState(true);

    let sliderRef1 = useRef(null);
    let sliderRef2 = useRef(null);

    useEffect(() => {
      const fetchSuggestedGames = async () => {
      setLoadingSuggested(true)
      try {
        const response = await api.get(`/games/${id}/suggested`);
        setSuggestedGames(response.data);
      } catch (err) {
        console.error("Erro ao buscar sugestões:", err);
      } finally {
        setLoadingSuggested(false);
      }
    };
      const fetchGame = async () => {
        window.scrollTo(0, 0);
        try {
          const [gameRes, screenshotsRes] = await Promise.all([
            api.get(`/games/${id}`),
            api.get(`/games/${id}/screenshots`)
          ]);
          setGame(gameRes.data);
          setPlatforms(gameRes.data.platforms);
          setGenres(gameRes.data.genres);
          setScreenshots(screenshotsRes.data);
          setTags(gameRes.data.tags)
          await fetchSuggestedGames();
        } catch (err) {
          console.error("Erro ao buscar dados do jogo:", err);
        } finally {
          setLoading(false);
        }
      };
    
      fetchGame();
  }, [id]);

  useEffect(() => {
    const checkIfInList = async () => {
      if (!user) return;

      try {
        const response = await api.get(`/user/${user._id}/gameList`);
        const list = response.data;
        const exists = list.some((g) => g.id === game.id);
        setIsInList(exists);
      } catch (err) {
        console.error("Erro ao verificar lista do usuário:", err);
      }
    };

    if (game && user) {
      checkIfInList();
    }
  }, [game, user]);

    useEffect(() => {
      setNav1(sliderRef1.current);
      setNav2(sliderRef2.current);
    }, []);

    const NextArrow = ({ onClick }) => (
      <Button
        onClick={onClick}
        size="large"
        sx={{
          position: 'absolute',
          right: '-45px',
          height:'80%',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1,
        }}
      >
        <ChevronRight fontSize='large'/>
      </Button>
    );
    
    const PrevArrow = ({ onClick }) => (
      <Button
        onClick={onClick}
        size="small"
        sx={{
          position: 'absolute',
          left: '-45px',
          height:'80%',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1,
        }}
      >
        <ChevronLeft fontSize='large'/>
      </Button>
    );

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center',alignItems: 'center', height: '100%'}}>
            <CircularProgress />
        </Box>
    )

    if (!game) return <Typography>Jogo não encontrado</Typography>

    const handleAddToList = async () => {
      if (!user) {
        navigate("/login");
      } 
      try {
        await api.post(`/user/${user._id}/gameList`, {
          gameId: game.id,
        });
        setIsInList(true)
      } catch (err) {
        console.error("Erro ao adicionar jogo à lista:", err);
      }
    };

    const handleRemoveList = async () => {
      if (!user) {
        navigate("/login");
      } 
      try {
        await api.delete(`/user/${user._id}/gameList/${game.id}`);
        setIsInList(false)
      } catch (err) {
        console.error("Erro ao remover jogo da lista:", err);
      }
    };

    function formatDateBR(dateString) {
      const [year, month, day] = dateString.split("-");
      return `${day}/${month}/${year}`;
    }
    
    return(
        <Box sx={{ position: 'relative', padding: 4 }}>
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '40vh',
                    backgroundImage: `url(${game.background_image})`,
                    backgroundSize: 'cover',
                    opacity: 0.5,
                    backgroundPosition: 'center',
                    maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                    zIndex: -1,
                }}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent:'center', alignItems:'center'}}>
                <Typography variant="h1" fontWeight={700} mb={2}>{game.name}</Typography>
                <Box sx={{ display: 'flex', flexDirection:'row', gap:'4%', width: '100%', justifyContent:'center' }}>
                  <Box sx={{ maxWidth: '800px', width: '100%', paddingX: 2 }}>
                    <Slider
                      asNavFor={nav2}
                      ref={(slider1) => setNav1(slider1)}
                      arrows={false}
                      infinite={true}
                      slidesToShow={1}
                      swipeToSlide
                      style={{ maxWidth: '800px', width: '100%' }}
                    >
                      {screenshots.map((shot) => (
                        <Box
                          key={shot.id}
                          component="img"
                          src={shot.image}
                          alt="screenshot"
                          sx={{
                            width: '100%',
                            height: '400px',
                            objectFit: 'cover',
                            display: 'block',
                            borderRadius: 2
                          }}
                        />
                      ))}
                    </Slider>
                    <Slider
                      asNavFor={nav1}
                      ref={(slider2) => setNav2(slider2)}
                      slidesToShow={3}
                      swipeToSlide={true}
                      focusOnSelect={true}
                      infinite={false}
                      nextArrow={<NextArrow />}
                      prevArrow={<PrevArrow />}
                      style={{ maxWidth: '800px', width: '100%', marginTop: '16px' }}
                    >
                      {screenshots.map((shot) => (
                        <Box
                          key={shot.id}
                          component="img"
                          src={shot.image}
                          alt="screenshot"
                          sx={{
                            width: '100%',
                            height: '100px',
                            objectFit: 'cover',
                            display: 'block',
                            borderRadius: 2,
                          }}
                        />
                      ))}
                    </Slider>
                    <Typography variant="h5" fontWeight={550} mt={1}>Sobre</Typography>
                    <Typography
                      variant="body1"
                      sx={{ mt: 1 }}
                      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(game.description) }}
                    />
                  </Box>
                  
                  <Box sx={{ display:'flex', flexDirection:'column', gap: 2, maxWidth: '20%' }}>
                    <Paper sx={{ p: 3, width:'100%' }}>
                      <Typography variant="h5" fontWeight={550} mb={1}>{game.name}</Typography>
                      <Typography variant="body1" sx={{ mb: 0.5 }}>
                      <Box component="span" fontWeight={550}>Desenvolvedora:</Box>{' '}
                        {game.developers?.[0]?.name ?? 'Desenvolvedora desconhecida'}
                      </Typography>
                      <Typography variant="body1">
                        <Box component="span" fontWeight={550}>Publicadora:</Box>{' '}
                        {game.publishers?.[0]?.name ?? 'Publicadora desconhecida'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" my={1}>Lançado em: {formatDateBR(game.released)}</Typography>
                      <Button onClick={isInList ? handleRemoveList : handleAddToList} variant="contained" sx={{ textTransform: 'none', mt:1, width:'100%' }} size="large">
                        {isInList ? <TurnedIn/> : <TurnedInNot/>}
                        <Typography fontWeight={550}>{isInList ? "Remover da lista" : "Adicionar à lista"}</Typography>
                      </Button>
                    </Paper>

                    <Paper sx={{ p: 2 }}>
                      <Typography variant="h5" fontWeight={550} mb={1}>Categorias</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {genres.map((genre) => (
                          <Chip key={genre.id} label={genre.name} color="primary"/>
                        ))}
                      </Box>
                      <Typography variant="h5" fontWeight={550} my={1}>Tags</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {(showAllTags ? tags : tags.slice(0, 6)).map((tag) => (
                          <Chip key={tag.id} label={tag.name} color="primary" />
                        ))}
                        {tags.length > 5 && (
                          <Button
                            size="small"
                            onClick={() => setShowAllTags(!showAllTags)}
                            sx={{ textTransform: 'none' }}
                          >
                            {showAllTags ? 'Mostrar menos' : 'Mostrar mais'}
                          </Button>
                        )}
                      </Box>
                    </Paper>

                    <Paper sx={{ p: 3, width:'100%' }}>
                      <Typography variant="h5" fontWeight={550} mb={1}>Plataformas</Typography>
                      {platforms.map((platformObj)=>(
                        <Typography key={platformObj.platform.id}>
                          {platformObj.platform.name}
                        </Typography>
                      ))}
                    </Paper>

                    <Paper sx={{ p: 3, width:'100%' }}>
                      <Typography variant="h5" fontWeight={550} mb={1}>Avaliação</Typography>
                      <Typography variant="body1">{game.rating} / {game.rating_top}</Typography>
                    </Paper>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent:'center', alignItems:'center', mt:5}}>
                  <Typography variant="h5" fontWeight={550} mb={1}>Jogos semelhantes a {game.name}</Typography>
                    {loadingSuggested ? (
                      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 200 }}>
                        <CircularProgress />
                      </Box>
                    ) : (
                    <Grid container spacing={2} sx={{ mt: 2, justifyContent:'center', alignItems:'center'}}>
                      {suggestedGames.map((game) => (
                          <GameCard key={game.id} id={game.id} title={game.name} backgroundImage={game.background_image}/>
                      ))}
                    </Grid>
                    )}
                </Box>
            </Box>
        </Box>
    )
}