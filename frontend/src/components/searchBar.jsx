import { Autocomplete, Avatar, Box, CircularProgress, TextField, Typography, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";


export function SearchBar(){

    const theme = useTheme();
    const navigate = useNavigate()

    const [query, setQuery] = useState('');
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchGames = async () => {
      if (!query) {
        setOptions([]);
        return;
      }

      setLoading(true);
      try {
        const response = await api.get('/search', {
          params: { query },
        });
        setOptions(response.data);
      } catch (err) {
        console.error('Erro ao buscar jogos:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchGames();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

    return(
    <Box p={2} width={'100%'}>
      <Autocomplete
        freeSolo
        options={options}
        getOptionLabel={(option) =>
          typeof option === 'string' ? option : option.name
        }
        onInputChange={(event, value) => setQuery(value)}
        renderOption={(props, option) => (
            <Box
            component="li"
            {...props}
            onClick={() => navigate(`/games/${option.id}`)}
            sx={{
                position: 'relative',
                width: '100%',
                mb: 1,
                display: 'flex',
                alignItems: 'center',
                gap:1,
                borderRadius: 2,
                '& > *': {
                  position: 'relative',
                  zIndex: 1,
                },
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundImage: `
                    linear-gradient(
                      to right,
                      ${theme.palette.background.default} 0%,
                      ${theme.palette.background.default} 35%,
                      rgba(0,0,0,0) 100%
                    ),
                    url(${option.background_image})
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  filter: 'grayscale(100%)',
                  opacity: 0.5,
                  zIndex: 0,
                }, 
                '&:hover::before': {
                    filter: 'grayscale(0%)',
                    opacity: 1,
                },
            }}
            >
            <Avatar
              variant="rounded"
              src={option.background_image}
              alt={option.name}
              sx={{ width: 45, height: 60 }}
            />
            <Typography variant="body1" noWrap>
              {option.name}
            </Typography>
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Buscar jogos"
            variant="outlined"
            fullWidth
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading && <CircularProgress color="inherit" size={20} />}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />
    </Box>
    )
}