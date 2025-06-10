import { Box, Button } from '@mui/material';
import { GameCard } from './gameCard';
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from '@mui/icons-material';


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


export function CardCarousel({ games }) {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1260,
        settings: {
          slidesToShow: 3,
          centerPadding: '60px',
          slidesToScroll: 3,
        }
      },
      {
        breakpoint: 960,
        settings: {
          slidesToShow: 2,
          centerPadding: '40px',
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          centerPadding: '20px',
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <Box sx={{ width: '100%',  position: 'relative' }}>
    <Box sx={{ px: '50px' }}>
      <Slider {...settings}>
        {games.map((game) => (
          <Box key={game.id} sx={{ px: 1, width: '100%' }}>
            <GameCard
              id={game.id}
              title={game.name}
              backgroundImage={game.background_image}
            />
          </Box>
        ))}
      </Slider>
      </Box>
    </Box>
  );
};