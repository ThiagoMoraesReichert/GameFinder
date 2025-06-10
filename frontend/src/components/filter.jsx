import { useState } from "react";
import {
  Paper,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Grid,
} from "@mui/material";

export function Filter({ genres, onFilterChange }) {
  const [selectedGenres, setSelectedGenres] = useState([]);

  const handleChange = (genreId) => {
    let updated;
    if (selectedGenres.includes(genreId)) {
      updated = selectedGenres.filter((id) => id !== genreId);
    } else {
      updated = [...selectedGenres, genreId];
    }
    setSelectedGenres(updated);
    onFilterChange(updated);
  };

  return (
    <Paper sx={{ p: 2, width: '100%' }}>
      <Typography variant="subtitle1">
        Filtrar por categoria:
      </Typography>
      <FormGroup>
        <Grid container spacing={1}>
          {genres.map((genre) => (
            <Grid item xs={6} sm={4} md={3} key={genre.id}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedGenres.includes(genre.id)}
                    onChange={() => handleChange(genre.id)}
                  />
                }
                label={genre.name}
              />
            </Grid>
          ))}
        </Grid>
      </FormGroup>
    </Paper>
  );
}