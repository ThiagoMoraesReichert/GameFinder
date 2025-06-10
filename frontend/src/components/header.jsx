import { AppBar, Box, Button, Divider, IconButton, ListItemIcon, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import { AccountCircle, DarkMode, LightMode, ListAlt, Logout } from '@mui/icons-material'
import { useThemeMode } from "../context/themeContext";
import Logo from "../assets/logo.png"
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


export function Header(){

  const { mode, toggleTheme } = useThemeMode()
  const { user, logout } = useAuth();

  const navigate = useNavigate()

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return(
      <AppBar position="static" color="default">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <img src={Logo} onClick={() => navigate("/")} alt="Website Logo" style={{ height: 60, cursor: 'pointer' }}/>

            <Box sx={{ display:'flex', flexDirection:'row', gap:1 }}>
              {user ? (
                <>
                  <Button onClick={handleClick} size="small" sx={{ gap:1 }}>
                    <Typography color="text.primary">{user.name}</Typography>
                    <AccountCircle fontSize="large" color="primary"/>
                  </Button>
                  <Menu anchorEl={anchorEl} open={open} onClose={handleClose} onClick={handleClose}>
                    <MenuItem onClick={() => navigate("/game-list")}>
                      <ListItemIcon>
                        <ListAlt/>
                      </ListItemIcon>
                      <Typography>Minha lista</Typography>
                    </MenuItem>
                    <Divider/>
                    <MenuItem onClick={logout}>
                      <ListItemIcon>
                        <Logout/>
                      </ListItemIcon>
                      <Typography>Sair</Typography>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button onClick={() => navigate("/login")} color="primary">Login</Button>
              )}
              <IconButton onClick={toggleTheme} variant="contained" color="primary">
                  {mode === 'light' ? <DarkMode/> : <LightMode/>}
              </IconButton>
            </Box>
          </Toolbar>
      </AppBar>
  )
}