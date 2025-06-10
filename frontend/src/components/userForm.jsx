import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export function UserForm({ title, onSubmit, submitText, showConfirmPassword = false, onError }){
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (showConfirmPassword && password !== confirmPassword) {
      onError?.("As senhas não coincidem.");
      return;
    }

    onSubmit({ name, password });
    setName("");
    setPassword("");
    setConfirmPassword("");
  };

  const navigate = useNavigate()

  return(
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
          <Paper elevation={3} sx={{ p: 4, width: 400 }}>
            <Typography variant="h5" mb={2}>{title}</Typography>
            <Stack component="form" spacing={2} onSubmit={handleSubmit}>
              <TextField
                label="Nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                margin="normal"
                fullWidth
              />
              <TextField
                label="Senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
              />
              {showConfirmPassword && (
                <TextField
                  label="Confirmar Senha"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  margin="normal"
                  fullWidth
                />
              )}
              <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
                {submitText}
              </Button>
              <Typography 
                onClick={() => {
                  if (showConfirmPassword) {
                    navigate('/login');
                  } else {
                    navigate('/register');
                  }
                }}
                sx={{
                mt: 2,
                textAlign: 'center',
                color: 'primary.main',
                cursor: 'pointer',
                '&:hover': { textDecoration: 'underline' },
              }}>
                {showConfirmPassword ? 'Já tem uma conta? Faça login.' : 'Não tem uma conta? Crie aqui.'}
              </Typography>
            </Stack>
          </Paper>
      </Box>
  )
}