import { BrowserRouter } from "react-router-dom";
import { Header } from "./components/header";
import { AuthProvider } from "./context/authContext";
import { CustomThemeProvider } from "./context/themeContext";
import AppRoutes from "./routes/routes";
import { CssBaseline, GlobalStyles } from "@mui/material";

function App() {
  return (
    <CustomThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <CssBaseline />
          <GlobalStyles
            styles={{
              html: { height: '100%' },
              body: { height: '100%', margin: 0 },
              '#root': { height: '100%' },
            }}
          />
          <Header />
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </CustomThemeProvider>
  );
}

export default App;
