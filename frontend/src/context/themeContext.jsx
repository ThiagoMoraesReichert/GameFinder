import { createContext, useContext, useMemo, useState } from "react";
import { darkTheme, lightTheme } from "../theme/index";
import { CssBaseline, ThemeProvider } from "@mui/material";

const ThemeContext = createContext()

export const useThemeMode = () => useContext(ThemeContext)

export function CustomThemeProvider({ children }){
    const [mode, setMode] = useState('dark')

    const toggleTheme = () => {
        setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
    }

    const theme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode])

    return(
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    )
}